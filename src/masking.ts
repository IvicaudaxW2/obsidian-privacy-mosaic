/** Keep the same line boundaries in both editors and rendered Markdown. */
export function toggleSelection(text: string, before = "", after = ""): string | null {
	// An unmatched delimiter in the surrounding line would consume the new pair.
	if ((before.match(/\+\+/g)?.length ?? 0) % 2 ||
		(after.match(/\+\+/g)?.length ?? 0) % 2 ||
		/\+$/.test(before) || /^\+/.test(after)) return null;
	if (/^\+\+[^+\n][\s\S]*\n[^+\n]+\+\+$/.test(text) && !text.slice(2, -2).includes("++")) {
		text = text.slice(2, -2);
	}
	const lines = text.split("\n");
	const marked = (s: string) => s.startsWith("++") && s.endsWith("++") &&
		s.length > 4 && !s.slice(2, -2).includes("++");
	const values = lines.map(s => s.trim()).filter(Boolean);
	if (!values.length || values.some(s => s.includes("++") && !marked(s))) return null;
	const unwrap = values.every(marked);
	return lines.map(line => {
		const value = line.trim();
		if (!value || (!unwrap && marked(value))) return line;
		return line.replace(value, () => unwrap ? value.slice(2, -2) : "++" + value + "++");
	}).join("\n");
}

export function editingRange(ranges: readonly { head: number }[], start: number, end: number): boolean {
	return ranges.some(({head}) => head > start && head < end);
}
