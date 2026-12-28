# Privacy Mosaic

Wrap a name, booking code or image in `++` to blur it in Obsidian. Hover or double-click to reveal just the part you need.

[Install](#installation) · [Usage](#usage) · [简体中文](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/blob/main/README.zh-CN.md) · **[Support on Afdian](https://afdian.com/a/IvicaudaxW10)**

![A film night note with the booking code, seat and ticket blurred on the left and revealed on the right](assets/mask-en.png)

Try `++583 209++` or `++![[ticket.png]]++` in Reading view or Live Preview.

**Masks are visual only.** The original text and images stay in the files. Check Reading view before sharing your screen. A hover or double-click can reveal the content.

**Questions or feedback?** Email [ivicaudax.works@gmail.com](mailto:ivicaudax.works@gmail.com?subject=Privacy%20Mosaic).

## Installation

Privacy Mosaic is available in [Obsidian Community Plugins](https://community.obsidian.md/plugins/privacy-mosaic).

In Obsidian, go to **Settings → Community plugins → Browse**. Search for **Privacy mosaic** by **IvicaudaxW2**, then click **Install** and **Enable**. If it hasn’t appeared in your app yet, use the [latest release](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/releases/latest) for manual installation.

## Features

- Privacy-focused masking for text and image content
- Simple `++content++` syntax for inline text and image embeds
- Works in both reading mode and live preview
- Supports hover reveal or double-click reveal
- Adjustable blur strength and transition duration
- Commands for wrapping a selection and revealing all masked content

## Usage

![Masking text and images in Obsidian](assets/demo.gif)

### Basic syntax

```markdown
This is normal text and ++this is masked text++.

Here is a masked image: ++![[photo.png]]++

Here is a masked external image: ++![photo](https://example.com/photo.png)++

Multiple items: ++secret A++ and ++secret B++
```

### Commands

| Command | Description |
| --- | --- |
| `Toggle mosaic on selection` | Wrap or unwrap the current selection with `++...++` |
| `Reveal/hide all mosaic` | Show or hide all masked content in the current view |

You can assign hotkeys in `Settings -> Hotkeys` by searching for `Privacy Mosaic`.

For multiple lines the command wraps each nonblank line separately. To remove a mask, select the entire span including both `++` markers. Select overlapping or mixed spans separately. Reveal all affects only the active note pane and resets when you switch notes.

### Settings

| Setting | Default | Description |
| --- | --- | --- |
| Enable in editing mode | On | Apply masking in live preview |
| Reveal mode | Hover | Reveal on hover or by double-click |
| Blur strength | 8px | Blur intensity from `1` to `20` |
| Transition duration | 200ms | Animation duration from `0` to `500` ms |

## Support

Privacy Mosaic is free. If you find it useful, you can [support the developer on Afdian](https://afdian.com/a/IvicaudaxW10).

## License

[MIT](./LICENSE)
