# Privacy Mosaic

在 Obsidian 里，用 `++` 把取票码、姓名或图片链接包起来就能遮住。想看哪一处，悬停或双击就能单独显示。

[安装](#安装) · [使用方法](#使用方法) · [English](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/blob/main/README.md) · **[爱发电支持作者](https://afdian.com/a/IvicaudaxW10)**

![观影笔记中的取票码、座位号和电子票，左侧遮盖，右侧逐项双击显示](assets/mask-zh.png)

试试 `++583 209++` 或 `++![[ticket.png]]++`。支持阅读视图和实时预览。

**遮盖只改变显示效果。** 原文和原图仍在文件里。分享屏幕前先用阅读视图检查，注意悬停或双击可能显示内容。

**遇到问题或有建议？** 欢迎发邮件到 [ivicaudax.works@gmail.com](mailto:ivicaudax.works@gmail.com?subject=Privacy%20Mosaic)。

## 安装

Privacy Mosaic 已上架 [Obsidian 社区插件目录](https://community.obsidian.md/plugins/privacy-mosaic)。

在 Obsidian 打开 **设置 → 第三方插件 → 浏览**，搜索 **Privacy mosaic**，认准作者 **IvicaudaxW2**，点击 **安装** 并 **启用**。如果客户端暂时搜不到，可以先从 [最新发行版](https://github.com/IvicaudaxW2/obsidian-privacy-mosaic/releases/latest) 下载安装包，按页面说明手动安装。

## 功能特性

- 面向隐私保护的文本与图片遮盖
- 使用简单的 `++content++` 语法包裹内容
- 同时支持 Reading mode 和 Live Preview
- 支持悬停显示或双击显示
- 可调整模糊强度和过渡动画时长
- 提供“包裹选中内容”和“显示或隐藏全部遮盖”命令

## 使用方法

![在 Obsidian 里遮盖文字和图片](assets/demo.gif)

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
