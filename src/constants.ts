/** Resolve delimiter pairs per paragraph, including old soft-line selections. */
export function* maskSpans(text: string): IterableIterator<{ start: number; end: number }> {
	// Each scan owns its cursor so two panes can iterate independently.
	const paragraphs = /[^\n]+(?:\n(?![ \t]*\n)[^\n]+)*/g;
	let paragraph: RegExpExecArray | null;
	while ((paragraph = paragraphs.exec(text)) !== null) {
		const value = paragraph[0];
		const tokens: number[] = [];
		const lastPair = value.lastIndexOf("++");
		for (let at = value.indexOf("++"); at !== -1; at = value.indexOf("++", at + 2)) {
			// A standalone C++ (including C++17) is not an opener. A closing
			// pair still belongs to the current mask, including ++C++ and ++ABC++.
			if (tokens.length % 2 === 0 && value[at - 1] === "C" &&
				!/[a-zA-Z0-9_]/.test(value[at - 2] ?? "") &&
				/^(?:\d{2})?[\s:：,.，。;；、!?！？()（）/]/.test(value.slice(at + 2, at + 5)) &&
				at < lastPair && value.indexOf("++", at + 2) < lastPair) continue;
			tokens.push(at);
		}
		// Prefer a complete pair over an unrelated postfix operator such as C++.
		if (tokens.length % 2 !== 0) {
			const stray = tokens.findIndex((i, n) => n % 2 === 0 && i > 0 &&
				/\w/.test(value[i - 1]) && /\s/.test(value[i + 2] ?? " "));
			if (stray >= 0) tokens.splice(stray, 1);
		}
		for (let i = 0; i + 1 < tokens.length; i += 2) {
			const start = paragraph.index + tokens[i];
			const end = paragraph.index + tokens[i + 1] + 2;
			if (end > start + 4) yield { start, end };
		}
	}
}

export const MOSAIC_BLUR_CLASS = "mosaic-blur";
export const MOSAIC_REVEALED_CLASS = "mosaic-revealed";
export const MOSAIC_ALL_REVEALED_CLASS = "mosaic-all-revealed";
export const MOSAIC_HOVER_MODE_CLASS = "mosaic-hover-mode";

// Settings interface
export interface MosaicSpoilerSettings {
	revealMode: "hover" | "dblclick";
	blurStrength: number;
	transitionDuration: number;
	enableInEditMode: boolean;
}

// Default settings
export const DEFAULT_SETTINGS: MosaicSpoilerSettings = {
	revealMode: "hover",
	blurStrength: 8,
	transitionDuration: 200,
	enableInEditMode: true,
};
