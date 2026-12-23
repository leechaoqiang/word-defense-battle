# 字词保卫战 · 小猫守果园

用浏览器打开 [dist/index.html](dist/index.html) 即可开始游戏。若使用 ZIP 备份，请先完整解压，保留目录结构。

## 恐龙勋章

在同一关里，每连对 3 道常规题，就会随机遇到霸王龙、棘龙、迅猛龙、三角龙或肿头龙。恐龙从右向左跑，边跑边咆哮。看它头顶的汉字和拼音或英语单词，选中相同的字卡，即可获得对应的勋章。点恐龙能听读音，点灯泡能看提示。

挑战期间原跑道和通关计时暂停。选错可以重试，错过不扣爱心或星星。3–5 岁模式下，恐龙会在防线前停下等待。勋章按玩家即时保存，同一种可以重复获得。在首页点「恐龙勋章」查看收藏，点勋章听咆哮。

## 定时休息与唐诗

同一浏览器累计玩满 **20 分钟**，游戏会锁屏休息 **3 分钟**。普通关卡和恐龙挑战都计时，切换玩家或课程会接着累计。首页、暂停、种植选择、结算和后台时间不计入游戏时长。休息倒计时在后台继续，时间到了点「继续游戏」回到原来的题目。

家长可点「家长解锁」，将屏幕上的四个大写数字逐位换成阿拉伯数字，保留开头的零。提前解锁和正常休息结束都会重新计时。这个口令用于提醒孩子请家长帮忙，读得懂大写数字的孩子也能输入。计时保存在本机浏览器中，刷新后保留剩余休息时间，但不会恢复未完成的关卡。清除或禁用本地存储会影响记录。

每次休息会从[《唐诗三百首》](https://www.shiku.org/shiku/gs/tangdai.htm)中精选的 10 首五言绝句里随机抽一首。游戏使用原创旋律和伴奏，以 [Piper 中文语音模型](https://huggingface.co/writeAPoemForYou/piper-voices-zh-AISHELL-3)合成普通话语音，再用 WORLD 调整音高和时长，制作成随游戏提供的演唱音频。每首约 48 秒，休息期间循环播放。若游戏已静音或浏览器限制自动播放，点「播放诗歌」即可收听。

## 修改源码

本项目直接运行 `dist/` 中的 HTML、CSS 和 JavaScript。文件可直接编辑，保存后刷新浏览器即可，无需安装依赖或编译。请保留 `dist/`，清理它会删除游戏源码和美术资源。

| 文件 | 内容 |
| --- | --- |
| [index.html](dist/index.html) | 游戏入口、界面结构、伙伴和图标的 SVG 图形 |
| [game.js](dist/game.js) | 菜单、答题、关卡流程、动画、朗读和音效 |
| [garden.js](dist/garden.js) | 阳光、种植、移动和皇冠挑战规则 |
| [dinosaurs.js](dist/dinosaurs.js) | 恐龙奖励题的触发、移动、重试和结算规则 |
| [dino-art.js](dist/dino-art.js)、[dinosaurs.css](dist/dinosaurs.css)、[roar.js](dist/roar.js) | 恐龙和勋章的 SVG 图形、动画、界面及咆哮声 |
| [progress.js](dist/progress.js) | 玩家、通关星星、恐龙勋章、存档和前五名排名 |
| [rest-clock.js](dist/rest-clock.js)、[rest.js](dist/rest.js)、[rest.css](dist/rest.css) | 游戏时长、休息倒计时、家长解锁和锁屏界面 |
| [poems.js](dist/poems.js)、[audio/](dist/audio/) | 唐诗选集及对应的本地演唱音频 |
| [lessons.js](dist/lessons.js) | 选择年级、学期和分龄课程 |
| [words.js](dist/words.js) | 分龄练习词库 |
| [sh-chinese.js](dist/sh-chinese.js) | 上海一至五年级语文词库 |
| [sh-english.js](dist/sh-english.js)、[sh-english-23.js](dist/sh-english-23.js)、[sh-english-45.js](dist/sh-english-45.js) | 一年级、二至三年级、四至五年级英语词库 |
| [game.css](dist/game.css)、[garden.css](dist/garden.css) | 页面布局、样式和动画 |
| [art/](dist/art/) | 角色、标题及横竖屏背景图片 |

音效由浏览器实时合成。中英文朗读取决于设备可用的语音。玩家进度和排行榜保存在浏览器的本地存储中，复制源码不会迁移这些记录。

## 运行测试

安装 Node.js 后，在工程根目录执行 `node --test`，可检查 [tests/](tests/) 下的课程、种植规则、恐龙挑战、存档和定时休息测试。
