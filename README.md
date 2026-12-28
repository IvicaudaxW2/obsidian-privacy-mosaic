# Privacy Mosaic

[简体中文说明](./README.zh-CN.md)

Privacy mosaic is an [Obsidian](https://obsidian.md) plugin for hiding sensitive text and images behind a blur or mosaic-style mask. It uses `++content++` syntax and supports both hover reveal and double-click reveal.

**[Install from Obsidian Community Plugins](https://community.obsidian.md/plugins/privacy-mosaic)**

In Obsidian, go to **Settings → Community plugins → Browse**. Search for **Privacy mosaic** by **IvicaudaxW2**, then click **Install** and **Enable**. If it hasn’t appeared in your app yet, use the [latest release](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/releases/latest) for manual installation.

**Questions or feedback?** Email [ivicaudax.works@gmail.com](mailto:ivicaudax.works@gmail.com?subject=Privacy%20Mosaic).

**Before sharing your screen**  Blur only changes what you see. Notes and attachments retain the original content. Editing inside a mask, disabling the plugin or sharing the file can expose it. Check Reading view first and keep the pointer off masked content.

![Demo](assets/demo.gif)

## Features

- Privacy-focused masking for text and image content
- Simple `++content++` syntax for inline text and image embeds
- Works in both reading mode and live preview
- Supports hover reveal or double-click reveal
- Adjustable blur strength and transition duration
- Commands for wrapping a selection and revealing all masked content

## Usage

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
