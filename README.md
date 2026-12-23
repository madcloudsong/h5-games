# Cloudy 游戏厅

[GitHub Pages](https://madcloudsong.github.io/h5-games/) · [直接玩《潮刃》轻量版](https://madcloudsong.github.io/h5-games/games/tidebreaker-lite/) · [玩原版](https://madcloudsong.github.io/h5-games/games/tidebreaker/) · [GPT Sites 原版](https://cloudy-h5-games.cloudysong.chatgpt.site/)

这里收录打开浏览器就能玩的单页 H5 游戏。首页只加载封面和玩法介绍。点卡片可选择开场天气、收藏游戏，或保存完整的单页文件。

<a href="https://madcloudsong.github.io/h5-games/"><img width="164" height="164" src="assets/play.png" alt="扫码打开 Cloudy 游戏厅"></a>

## 01　潮刃 · 第七潮闸

![蓝金机甲在港城迎战白翼天衡](assets/tidebreaker/gallery/duel.jpg)

在雨中的港区试试剑刃风暴。往出生点左侧走，砍倒一棵树，拆掉一间岗房，清障支线会把攻击力和生命上限各提高 50%。击破两批巡防机后，白翼机甲「天衡」会苏醒。

| 版本 | 单个 HTML | 画面与声音 |
| --- | ---: | --- |
| [轻量版](https://madcloudsong.github.io/h5-games/games/tidebreaker-lite/) | 1.13 MB | 用代码生成材质、地形和环境光，用 Web Audio 合成配乐与音效 |
| [原版](https://madcloudsong.github.io/h5-games/games/tidebreaker/) | 12.30 MB | 内嵌真实环境光照图、照片材质与音频采样 |

两版均可离线运行，包含相同的两张地图、四种天气和完整战斗。游戏厅默认打开原版。也可以从[已选中轻量版的游戏卡片](https://madcloudsong.github.io/h5-games/?game=tidebreaker&edition=lite)进入。分享时会保留选择的版本和开场天气。

- 默认雨天，战斗 20 秒后下雪。晴天、雨天、雪天、星夜都能手动选择。
- 两张场地可在暂停菜单中切换。每张场地有 71 件可破坏物，草会随脚步和剑气弯折。
- 电脑用 WASD 移动，左键连斩，空格后接攻击可跳劈。右键冲刺，配合 A / D 侧滚。F 放剑刃风暴，Q 锁定，Esc 暂停，V 切换鼠标捕获。
- 手机用左侧摇杆移动，右侧按钮战斗。滑动空白处转镜头，双指缩放。推荐横屏。
- 需要支持 WebGL 2 的浏览器。点击「下载单页」保存所选版本的 HTML。电脑可直接离线打开。手机文件预览器可能限制脚本，建议使用在线入口。

### 实机与制作对照

[岗房拆除动图](assets/tidebreaker/gallery/collapse.gif) · [两档水面倒影对比](assets/tidebreaker/gallery/reflection.jpg) · [锁定时横移的修正前后](assets/tidebreaker/gallery/steering.jpg)

## 目录和维护

网站由 GitHub Pages 从 `main` 分支根目录发布，无须构建。所有资源使用相对路径，支持项目子目录和独立域名。

| 路径 | 内容 |
| --- | --- |
| `index.html`、`arcade.css`、`arcade.js` | 游戏库、收藏、说明和视频播放器 |
| `games.js` | 按显示顺序排列的作品信息 |
| `games/<id>/index.html` | 可直接运行与下载的默认单文件游戏 |
| `games/tidebreaker-lite/index.html` | 纯程序化轻量版，独立于原版地址 |
| `assets/<id>/` | 标题、开场封面、实机片段和截图 |

新增游戏时，在 `games.js` 中添加条目，按相同的 `id` 放入游戏和封面。多版本游戏可以用 `editions` 指定不同的子目录，首项为默认版本。天气选项的位置从 0 开始，对应游戏的 `?weather=` 参数。每段演示提供同名的 WebP 封面和 MP4 短片。

## 制作与素材

《潮刃》使用 [Three.js](https://threejs.org/) 实时渲染，MIT 许可随游戏文件保留。模型装甲、机械关节、动作、场景交互和界面在项目内制作。原版的部分环境光、表面材质及植被来自 [Poly Haven](https://polyhaven.com/license) 的 CC0 资源。游戏厅封面和实机片段取自原版。

[天气截图](assets/tidebreaker/gallery/seasons.jpg) · [清障](assets/tidebreaker/gallery/charge.jpg) · [任务奖励](assets/tidebreaker/gallery/upgrade.jpg) · [手机触控](assets/tidebreaker/gallery/touch.jpg) · [港区](assets/tidebreaker/gallery/port.jpg) · [激光](assets/tidebreaker/gallery/laser.jpg)
