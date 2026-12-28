import { MOSAIC_BLUR_CLASS, maskSpans, MOSAIC_REVEALED_CLASS } from "./constants";
import type MosaicSpoilerPlugin from "./main";

type Part = { node: Text | HTMLElement; start: number; end: number };
const blocks = "p,li,h1,h2,h3,h4,h5,h6,blockquote,td,th,div,ul,ol,table,section";

/** Match across inline nodes, but never combine unrelated paragraphs or list items. */
export function createReadingModeProcessor(plugin: MosaicSpoilerPlugin) {
	return (root: HTMLElement): void => {
		let text = "";
		let parts: Part[] = [];
		function append(node: Text | HTMLElement, value: string) {
			parts.push({ node, start: text.length, end: text.length + value.length });
			text += value;
		}

		function flush() {
			if (text.includes("++")) maskRun(text, parts, plugin);
			text = "";
			parts = [];
		}

		function visit(parent: HTMLElement) {
			for (const node of Array.from(parent.childNodes)) {
				if (node.nodeType === 3) {
					append(node as Text, node.textContent ?? "");
					continue;
				}
				if (node.nodeType !== 1) continue;
				const el = node as HTMLElement;
				if (el.matches(".mosaic-blur,script,style,textarea,button,svg")) {
					flush();
				} else if (el.matches(".internal-embed,img,.image-embed,.media-embed")) {
					// Treat each image as one unit. Never rewrite its HTML or alt text.
					append(el, "\uFFFC");
				} else if (el.matches("br")) {
					// Some renderers emit both a br and a newline for one soft break.
					text += " ";
				} else {
					const boundary = el.matches(blocks);
					if (boundary) flush();
					visit(el);
					if (boundary) flush();
				}
			}
		}

		if (root.closest(".mosaic-blur")) return;
		visit(root);
		flush();
	};
}

function maskRun(text: string, parts: Part[], plugin: MosaicSpoilerPlugin) {
	// Process right to left so earlier offsets in a shared text node remain valid.
	const matches = Array.from(maskSpans(text));
	let last = parts.length - 1;
	for (const { start, end } of matches.reverse()) {
		const group: HTMLElement[] = [];
		while (last >= 0 && parts[last].start >= end) last--;
		for (let i = last; i >= 0 && parts[i].end > start; i--) {
			const { node, start: offset, end: limit } = parts[i];
			const from = Math.max(start, offset);
			const to = Math.min(end, limit);
			if (node.nodeType !== 3) {
				const image = node as HTMLElement;
				image.classList.add(MOSAIC_BLUR_CLASS, "mosaic-reading-image");
				group.push(image);
				continue;
			}
			const value = text.slice(Math.max(from, start + 2), Math.min(to, end - 2));
			const target = node as Text;
			const after = target.splitText(to - offset);
			target.deleteData(from - offset, to - from);
			if (!value) continue;
			const span = target.ownerDocument.createDocumentFragment().createSpan({ cls: MOSAIC_BLUR_CLASS, text: value });
			after.before(span);
			group.push(span);
		}
		for (const piece of group) {
			piece.addEventListener("dblclick", event => {
				if (plugin.settings.revealMode !== "dblclick") return;
				event.preventDefault();
				event.stopPropagation();
				const show = !piece.classList.contains(MOSAIC_REVEALED_CLASS);
				for (const item of group) item.classList.toggle(MOSAIC_REVEALED_CLASS, show);
			});
		}
	}
}
