# Privacy Mosaic

[English README](./README.md)

Privacy Mosaic 是一个 [Obsidian](https://obsidian.md) 插件，用来为文本和图片添加模糊或马赛克式遮盖，适合隐藏隐私信息、敏感截图或暂时不想直接展示的内容。插件使用 `++content++` 语法，并支持悬停显示和双击显示两种交互方式。

**[已上架 Obsidian 社区插件，点此安装](https://community.obsidian.md/plugins/privacy-mosaic)**

在 Obsidian 打开 **设置 → 第三方插件 → 浏览**，搜索 **Privacy mosaic**，认准作者 **IvicaudaxW2**，点击 **安装** 并 **启用**。如果客户端暂时搜不到，可以先从 [最新发行版](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/releases/latest) 下载安装包，按页面说明手动安装。

**遇到问题或有建议？** 欢迎发邮件到 [ivicaudax.works@gmail.com](mailto:ivicaudax.works@gmail.com?subject=Privacy%20Mosaic)。

**分享屏幕前请注意**  模糊只影响显示，笔记和附件仍保留原文与原图。进入标记内编辑、关闭插件或直接分享文件都会露出内容。分享前请用阅读模式检查，避免鼠标悬停在遮盖处。

![Demo](assets/demo.gif)

## 功能特性

- 面向隐私保护的文本与图片遮盖
- 使用简单的 `++content++` 语法包裹内容
- 同时支持 Reading mode 和 Live Preview
- 支持悬停显示或双击显示
- 可调整模糊强度和过渡动画时长
- 提供“包裹选中内容”和“显示或隐藏全部遮盖”命令

## 使用方法

### 基本语法

```markdown
这是普通文本，++这是被遮盖的文本++。

这是被遮盖的图片：++![[photo.png]]++

这是被遮盖的外链图片：++![photo](https://example.com/photo.png)++

多个内容也可以一起使用：++秘密 A++ 和 ++秘密 B++
```

### 命令

| 命令 | 说明 |
| --- | --- |
| `Toggle mosaic on selection` | 为当前选中文本添加或移除 `++...++` |
| `Reveal/hide all mosaic` | 显示或隐藏当前视图中的全部遮盖内容 |

你可以在 `设置 -> 快捷键` 中搜索 `Privacy Mosaic`，为这些命令分配快捷键。

跨行选择会逐行添加标记，空行保留。想取消遮盖，选中包含两侧 `++` 的完整片段，再执行一次命令。复杂的混合标记请分开操作。显示全部只作用于当前笔记窗格，切换笔记会重新遮盖。

### 设置项

| 设置项 | 默认值 | 说明 |
| --- | --- | --- |
| Enable in editing mode | 开启 | 是否在 Live Preview 中启用遮盖 |
| Reveal mode | Hover | 通过悬停或双击显示内容 |
| Blur strength | 8px | 模糊强度，范围 `1` 到 `20` |
| Transition duration | 200ms | 动画时长，范围 `0` 到 `500` 毫秒 |

## 支持开发者

插件免费使用。如果它帮到了你，可以在[爱发电](https://afdian.com/a/IvicaudaxW10)支持我。

## 许可证

[MIT](./LICENSE)
