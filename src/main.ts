import { MarkdownView, Notice, Plugin } from "obsidian";
import type { Extension } from "@codemirror/state";
import {
	DEFAULT_SETTINGS, MOSAIC_ALL_REVEALED_CLASS, MOSAIC_HOVER_MODE_CLASS,
	MOSAIC_REVEALED_CLASS, type MosaicSpoilerSettings,
} from "./constants";
import { MosaicSpoilerSettingTab } from "./settings";
import { createReadingModeProcessor } from "./readingModeProcessor";
import { createLivePreviewExtension } from "./livePreviewExtension";
import { toggleSelection } from "./masking";

function conceal(root: HTMLElement) {
	root.classList.remove(MOSAIC_ALL_REVEALED_CLASS);
	root.querySelectorAll(".mosaic-held").forEach(el => el.classList.remove("mosaic-held"));
	root.querySelectorAll("." + MOSAIC_REVEALED_CLASS).forEach(el => el.classList.remove(MOSAIC_REVEALED_CLASS));
}

export default class MosaicSpoilerPlugin extends Plugin {
	settings: MosaicSpoilerSettings = { ...DEFAULT_SETTINGS };
	private editorExtensions: Extension[] = [];
	private readonly windows = new Map<Document, AbortController>();

	async onload(): Promise<void> {
		const saved = await this.loadData() as Partial<MosaicSpoilerSettings> | null;
		this.settings = { ...DEFAULT_SETTINGS, ...saved };
		const ws = this.app.workspace;
		const attach = (doc: Document) => {
			if (this.windows.has(doc)) return;
			const controller = new AbortController();
			this.windows.set(doc, controller);
			this.styleWindow(doc);
			const options = { capture: true, signal: controller.signal };
			let held: Element | null = null;
			const release = () => {
				held?.classList.remove("mosaic-held");
				held = null;
			};
			doc.addEventListener("pointerdown", event => {
				release();
				if (event.pointerType !== "touch" || this.settings.revealMode !== "hover") return;
				held = (event.target as Element | null)?.closest(".mosaic-blur") ?? null;
				held?.classList.add("mosaic-held");
			}, options);
			doc.addEventListener("pointerup", release, options);
			doc.addEventListener("pointercancel", release, options);
			doc.defaultView?.addEventListener("blur", release, options);
			controller.signal.addEventListener("abort", release, {once:true});
		};
		attach(ws.containerEl.ownerDocument);
		ws.iterateAllLeaves(leaf => attach(leaf.view.containerEl.ownerDocument));
		this.registerEvent(ws.on("window-open", (_, win) => attach(win.document)));
		this.registerEvent(ws.on("window-close", (_, win) => {
			this.windows.get(win.document)?.abort();
			this.windows.delete(win.document);
		}));
		this.registerEvent(ws.on("active-leaf-change", () => this.concealViews()));
		this.registerEvent(ws.on("file-open", () => this.concealViews()));

		this.registerMarkdownPostProcessor(createReadingModeProcessor(this));
		this.editorExtensions.push(createLivePreviewExtension(this));
		this.registerEditorExtension(this.editorExtensions);

		this.addCommand({
			id: "toggle-mosaic-selection",
			name: "Toggle mosaic on selection",
			editorCallback: editor => {
				const selection = editor.getSelection();
				if (!selection.trim()) return;
				const from = editor.getCursor("from");
				const to = editor.getCursor("to");
				const result = editor.listSelections().length === 1 ? toggleSelection(selection,
					editor.getLine(from.line).slice(0, from.ch),
					editor.getLine(to.line).slice(to.ch)) : null;
				if (result === null) {
					new Notice("Select one complete mask or separate lines without overlapping markers.");
					return;
				}
				editor.replaceSelection(result);
			},
		});
		this.addCommand({
			id: "reveal-hide-all-mosaic",
			name: "Reveal/hide all mosaic",
			checkCallback: checking => {
				const view = ws.getActiveViewOfType(MarkdownView);
				if (!view) return false;
				if (!checking) {
					const root = view.containerEl;
					if (root.classList.contains(MOSAIC_ALL_REVEALED_CLASS)) conceal(root);
					else root.classList.add(MOSAIC_ALL_REVEALED_CLASS);
				}
				return true;
			},
		});
		this.addSettingTab(new MosaicSpoilerSettingTab(this.app, this));
	}

	private concealViews(): void {
		for (const leaf of this.app.workspace.getLeavesOfType("markdown")) conceal(leaf.view.containerEl);
	}

	private styleWindow(doc: Document): void {
		doc.body.classList.toggle(MOSAIC_HOVER_MODE_CLASS, this.settings.revealMode === "hover");
		doc.body.style.setProperty("--mosaic-blur-strength", this.settings.blurStrength + "px");
		doc.body.style.setProperty("--mosaic-transition-duration", this.settings.transitionDuration + "ms");
	}

	async saveSettings(key: keyof MosaicSpoilerSettings): Promise<void> {
		if (key === "enableInEditMode") {
			this.editorExtensions.length = 0;
			if (this.settings.enableInEditMode) this.editorExtensions.push(createLivePreviewExtension(this));
			this.app.workspace.updateOptions();
		}
		if (key === "revealMode") this.concealViews();
		for (const doc of this.windows.keys()) this.styleWindow(doc);
		await this.saveData(this.settings);
	}

	onunload(): void {
		this.concealViews();
		for (const doc of this.windows.keys()) {
			this.windows.get(doc)?.abort();
			doc.body.classList.remove(MOSAIC_HOVER_MODE_CLASS);
			doc.body.style.removeProperty("--mosaic-blur-strength");
			doc.body.style.removeProperty("--mosaic-transition-duration");
		}
		this.windows.clear();
		this.editorExtensions.length = 0;
		this.app.workspace.updateOptions();
	}
}
