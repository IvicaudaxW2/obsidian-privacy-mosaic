import {
	Decoration, EditorView, ViewPlugin, WidgetType,
	type DecorationSet, type ViewUpdate,
} from "@codemirror/view";
import type { Extension, Range } from "@codemirror/state";
import { maskSpans, MOSAIC_BLUR_CLASS, MOSAIC_REVEALED_CLASS } from "./constants";
import { editingRange } from "./masking";
import type MosaicSpoilerPlugin from "./main";

const hidden = Decoration.replace({});
const blur = Decoration.mark({ class: MOSAIC_BLUR_CLASS });

class Boundary extends WidgetType {
	constructor(readonly side: "open" | "close") { super(); }
	toDOM(view: EditorView): HTMLElement {
		const marker = createSpan({ cls: "mosaic-img-" + this.side });
		return view.dom.ownerDocument.adoptNode(marker);
	}
}

const open = Decoration.replace({ widget: new Boundary("open") });
const close = Decoration.replace({ widget: new Boundary("close") });

/** Rendered embeds are CM widgets. Only touch embeds between paired delimiter widgets. */
function markedEmbeds(view: EditorView) {
	const targets = new Set<HTMLElement>();
	let inside = false;
	for (const el of Array.from(view.contentDOM.querySelectorAll<HTMLElement>(
		".mosaic-img-open,.mosaic-img-close,.internal-embed,.image-embed,img:not(.cm-widgetBuffer)"
	))) {
		if (el.closest(".cm-content") !== view.contentDOM) continue;
		if (el.matches(".mosaic-img-open")) inside = true;
		else if (el.matches(".mosaic-img-close")) inside = false;
		else if (inside && !el.parentElement?.closest(".internal-embed,.image-embed,.mosaic-blur")) {
			targets.add(el);
		}
	}
	return targets;
}

export function createLivePreviewExtension(plugin: MosaicSpoilerPlugin): Extension {
	return ViewPlugin.fromClass(class {
		decorations: DecorationSet;
		private targets = new Set<HTMLElement>();
		private destroyed = false;
		private observer: MutationObserver;
		private onDouble = (event: MouseEvent) => {
			if (plugin.settings.revealMode !== "dblclick") return;
			const target = (event.target as Element | null)?.closest(".mosaic-blur");
			if (target) {
				event.preventDefault();
				target.classList.toggle(MOSAIC_REVEALED_CLASS);
			}
		};

		constructor(private view: EditorView) {
			this.view.dom.addEventListener("dblclick", this.onDouble);
			this.observer = new MutationObserver(() => this.schedule());
			this.decorations = this.build();
		}

		update(update: ViewUpdate) {
			if (update.docChanged || update.viewportChanged || update.focusChanged || update.selectionSet) {
				this.decorations = this.build();
			}
		}

		destroy() {
			this.destroyed = true;
			this.observer.disconnect();
			this.view.dom.removeEventListener("dblclick", this.onDouble);
			this.sync(new Set());
		}

		private build(): DecorationSet {
			const view = this.view;
			const ranges: Range<Decoration>[] = [];
			let hasImages = false;
			const doc = view.state.doc;
			if (plugin.settings.enableInEditMode) {
				// Include the complete paragraphs touching either viewport boundary.
				let start = doc.lineAt(view.viewport.from), end = doc.lineAt(view.viewport.to);
				while (start.number > 1 && start.text.trim()) start = doc.line(start.number - 1);
				while (end.number < doc.lines && end.text.trim()) end = doc.line(end.number + 1);
				const text = doc.sliceString(start.from, end.to);
				for (const m of maskSpans(text)) {
					const from = start.from + m.start, to = start.from + m.end;
					if (view.hasFocus && editingRange(view.state.selection.ranges, from, to)) continue;
					const image = text.slice(m.start, m.end).includes("![");
					hasImages ||= image;
					ranges.push((image ? open : hidden).range(from, from + 2),
						blur.range(from + 2, to - 2),
						(image ? close : hidden).range(to - 2, to));
				}
			}
			if (hasImages) {
				this.observer.observe(view.contentDOM, {childList:true, subtree:true});
				this.schedule();
			} else {
				this.observer.disconnect();
				this.sync(new Set());
			}
			return Decoration.set(ranges, true);
		}

		private schedule() {
			if (this.destroyed) return;
			this.view.requestMeasure({
				key: this,
				read: markedEmbeds,
				write: targets => { if (!this.destroyed) this.sync(targets); },
			});
		}

		private sync(next: Set<HTMLElement>) {
			for (const el of this.targets) {
				if (!next.has(el)) el.classList.remove(MOSAIC_BLUR_CLASS, MOSAIC_REVEALED_CLASS);
			}
			for (const el of next) el.classList.add(MOSAIC_BLUR_CLASS);
			this.targets = next;
		}
	}, { decorations: value => value.decorations });
}
