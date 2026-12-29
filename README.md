# Frostline Alpine Curling

![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/xun-ye-agent/makefun-curling-frostline/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/xun-ye-agent/makefun-curling-frostline/reward.svg)

在高山冰场与电脑进行一场三局冰壶赛。用桌面版 Chrome 打开 `game/index.html` 即可离线游玩，游戏画面、物理模拟和合成音效都在这一个文件里。

[make.fun 赏金 · Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125)

## 第一壶

你执红壶，从左向右投向蓝、白、红相间的大本营（house）。先把 **Curl** 调到零，点击靶心，按一下空格投出。直线投壶时，**76%** 的力度刚好到达靶心。想体验刷冰，可以先把力度降到 72%，投出后再短按空格，观察落点如何变化。

| 操作 | 鼠标 | 键盘 |
| --- | --- | --- |
| 瞄准 | 点击或拖动冰面，自动估算方向和力度 | ↑ / ↓ 微调角度 |
| 力度 | 拖动 Power，白线标出 76% | ← / → 每次调 0.5 个百分点 |
| 旋转 | 拖动 Curl，左侧向上弯，右侧向下弯 | Q / E 调整旋转 |
| 投壶 | 点击 Throw | 按一下空格并松开 |
| 刷冰 | 按住冰面或 Sweep，松开即停 | 出手后再次按住空格 |
| 规则与暂停 | 点击右上角问号 | ? 或 Esc，打开后按 Esc 关闭 |
| 音效 | 点击扬声器 | M |

想绕过挡壶，先调旋转，再点击目标。虚线显示不刷冰时的预估路线，遇到其他壶时只画到首次接触点。**HIT** 表示预计碰撞，撞击力度足够时，箭头会指示被撞壶的初始移动方向。**SHORT** 表示过短，**OUT** 表示越界。刷冰会减小摩擦和弯曲幅度，让冰壶滑得更远、更直，首次碰撞后停止生效。

点击计分板上的 **CPU**，可以选择 Rookie、Club 或 Expert，默认为 Club。新难度从电脑下一次选球时生效。点击右上角的回转箭头并确认，可以随时重开比赛。

## 计分与后手

- 每局（end）双方交替投壶，每队四壶。队名下的亮条表示剩余壶数。第一局由你先投，黄队电脑持有后手（hammer）。锤子图标标出拥有该局最后一投的队伍。
- 投出的壶需要整体越过红色前掷线（hog line），碰到场内壶时例外。碰到侧边或整体越过后卫线（back line）的壶出局。
- 壶身只要碰到大本营外圈就有计分资格。双方投完后，比对方最近一壶更靠近靶心的每颗己方有效壶得 1 分。静止时，壶周围的彩色细圈标出当前可得分的壶。
- 得分队下一局先投，对手获得后手。没有有效壶或双方最近距离相同时为零分局，后手不变。三局后总分高者获胜，同分就逐局加赛，直到分出胜负。

## 本地打包

游玩时只需要 HTML 文件。打包时使用支持直接运行 TypeScript 的 Node.js 22，无需安装依赖。

1. 保留随项目提供的 `vendor/makefun-game.ts`。在 `main.ts` 旁准备 `screenshots/`，放入 3 或 4 张游戏实拍 PNG 或 JPEG，每张最多 262144 字节。按文件名排序的第一张用作封面，建议从 `01-cover.jpg` 开始命名。
2. 在项目目录执行 `node main.ts ./build`，选择新目录或空目录作为输出位置。未传目录参数时，优先使用环境变量 `OUTPUT_DIR`，再回退到 `/output`。
3. 入口会复制 `game/` 和 `screenshots/`，再调用供应库的 `buildDossier` 写出 `dossier.json`。源码文本上限为 163840 字节，游戏目录最多 993 个文件和子目录，合计不超过 48 MiB。

打包只写入本地目录，不会上传作品。
