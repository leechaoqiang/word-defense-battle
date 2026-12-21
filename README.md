# 字词保卫战 · 小猫守果园

用浏览器打开 [dist/index.html](dist/index.html) 即可开始游戏。若使用 ZIP 备份，请先完整解压，保留目录结构。

## 修改源码

本项目直接运行 `dist/` 中的 HTML、CSS 和 JavaScript。文件可直接编辑，保存后刷新浏览器即可，无需安装依赖或编译。请保留 `dist/`，清理它会删除游戏源码和美术资源。

| 文件 | 内容 |
| --- | --- |
| [index.html](dist/index.html) | 游戏入口、界面结构、伙伴和图标的 SVG 图形 |
| [game.js](dist/game.js) | 菜单、答题、关卡流程、动画、朗读和音效 |
| [garden.js](dist/garden.js) | 阳光、种植、移动和皇冠挑战规则 |
| [progress.js](dist/progress.js) | 玩家、通关星星、存档和前五名排名 |
| [lessons.js](dist/lessons.js) | 选择年级、学期和分龄课程 |
| [words.js](dist/words.js) | 分龄练习词库 |
| [sh-chinese.js](dist/sh-chinese.js) | 上海一至五年级语文词库 |
| [sh-english.js](dist/sh-english.js)、[sh-english-23.js](dist/sh-english-23.js)、[sh-english-45.js](dist/sh-english-45.js) | 一年级、二至三年级、四至五年级英语词库 |
| [game.css](dist/game.css)、[garden.css](dist/garden.css) | 页面布局、样式和动画 |
| [art/](dist/art/) | 角色、标题及横竖屏背景图片 |

音效由浏览器实时合成。中英文朗读取决于设备可用的语音。玩家进度和排行榜保存在浏览器的本地存储中，复制源码不会迁移这些记录。

## 运行测试

安装 Node.js 后，在工程根目录执行 `node --test`，可检查 [tests/](tests/) 下的课程、种植规则和存档测试。
