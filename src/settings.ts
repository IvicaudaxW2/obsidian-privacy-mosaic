import { App, PluginSettingTab, Setting, type SettingDefinitionItem } from "obsidian";
import type MosaicSpoilerPlugin from "./main";
import type { MosaicSpoilerSettings } from "./constants";

// Obsidian, declarative settings with older desktop/mobile fallback.
// https://docs.obsidian.md/plugins/guides/migrate-declarative-settings
const fields = [
	{
		name: "Enable in editing mode",
		desc: "Mask content while editing. A cursor inside a marked section exposes that section.",
		control: { type: "toggle", key: "enableInEditMode" },
	},
	{
		name: "Reveal mode",
		desc: "Hover to peek, or double-click to reveal and hide again.",
		control: { type: "dropdown", key: "revealMode", options: { hover: "Hover", dblclick: "Double-click" } },
	},
	{
		name: "Blur strength", desc: "Blur radius in pixels.",
		control: { type: "slider", key: "blurStrength", min: 1, max: 20, step: 1 },
	},
	{
		name: "Transition duration", desc: "Reveal time in milliseconds.",
		control: { type: "slider", key: "transitionDuration", min: 0, max: 500, step: 10 },
	},
] satisfies SettingDefinitionItem<keyof MosaicSpoilerSettings>[];

export class MosaicSpoilerSettingTab extends PluginSettingTab {
	constructor(app: App, private readonly owner: MosaicSpoilerPlugin) {
		super(app, owner);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return fields;
	}

	getControlValue(key: keyof MosaicSpoilerSettings): unknown {
		return this.owner.settings[key];
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		const s = this.owner.settings;
		if (key === "enableInEditMode" && typeof value === "boolean") s[key] = value;
		else if (key === "revealMode" && (value === "hover" || value === "dblclick")) s[key] = value;
		else if ((key === "blurStrength" || key === "transitionDuration") && typeof value === "number" && Number.isFinite(value)) {
			s[key] = key === "blurStrength" ? Math.clamp(value, 1, 20) : Math.clamp(value, 0, 500);
		} else return;
		await this.owner.saveSettings(key);
	}

	// Obsidian before 1.13 uses display() and the same value handlers.
	display(): void {
		this.containerEl.empty();
		for (const { name, desc, control } of fields) {
			const row = new Setting(this.containerEl).setName(name).setDesc(desc);
			const change = (v: unknown) => this.setControlValue(control.key, v);
			const s = this.owner.settings;
			switch (control.type) {
				case "toggle":
					row.addToggle(t => t.setValue(s[control.key]).onChange(change));
					break;
				case "dropdown":
					row.addDropdown(d => d.addOptions(control.options).setValue(s[control.key]).onChange(change));
					break;
				case "slider":
					row.addSlider(sl => sl.setLimits(control.min, control.max, control.step)
						.setValue(s[control.key]).onChange(change));
			}
		}
	}
}
