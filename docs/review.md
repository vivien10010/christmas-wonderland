# 实机制作与验收记录

[启动与操作](../README.md)　·　[成品原图](../screenshots/README.md)　·　[建模和渲染说明](./world.md)

所有画面都来自本项目在 Chrome 中的 WebGL 2 渲染。下文保留不同开发阶段的截图，便于看出问题和修正。对照图由实机 PNG 等比缩小为 JPEG。成品画廊可查看原分辨率。相隔多轮的两张图中，蒸汽、时钟、车辆、光点和天气位置可能不同。

## 第一轮　先排出小镇的轮廓

用[广场正面](./reviews/01-square.jpg)、[西侧斜角](./reviews/01-west.jpg)和[高空](./reviews/01-aerial.jpg)核对主树、钟楼、轮缘和环线。西侧看去，轮缘叠进树冠，车头很容易与礼品混在一起。开场改从正面略偏左看过去，给树顶与标题留出天空，保留斜侧机位供环绕时经过。轨道前段压低成弧，车头沿前景横向经过。

## 第二轮　靠近树枝和铁路

切到[树前](./reviews/02-needles.jpg)检查球饰间隙、蝴蝶结和灯线，切到[轨道上空](./reviews/02-railway.jpg)核对车距与树线。拆开枝梢和积雪层，增加针叶、分叉、吊线与局部暗面。给礼物加入折角、金箔图案、缎带和封签。为沿线小桥和站台留出通行空间，远山脚下再加入带窗格的房屋。成品可在画廊放大查看。

## 第三轮　把夜色和暖光分开

用[集市](./reviews/03-market.jpg)检查窗棂、木料与雪檐。用[树顶亮起](./reviews/03-light.jpg)和[烟花时刻](./reviews/03-fireworks.jpg)检查最暗、最亮时的可读性。将高亮扩散分为四个尺度，限制发光范围，保留暗处的蓝色。路灯与车头灯单独计算空气散射。树心的环境探针为金属球提供周围小镇的倒影。

## 第四轮　用鼠标、触摸和乘客视角找遮挡

| 观察 | 发现的问题 | 调整结果 |
| --- | --- | --- |
| 转到树后装扮 | [轮轴与支架挡住树干](./reviews/04-branches-before.jpg) | [绕到背侧时靠近树身，补偿镜头视角](./reviews/04-branches-after.jpg) |
| 坐进吊舱 | [横梁切过乘客视线](./reviews/04-wheel-before.jpg) | [把眼位移到吊舱窗边，保留相邻吊舱的运动](./reviews/04-wheel-after.jpg) |
| 放置、微调 | [拖动预览](./reviews/04-preview.jpg) | [选中挂件并调整姿态](./reviews/04-sliders.jpg) |

## 第五轮　逐帧复查与不同设备的画面

| 观察 | 调整前 | 调整后 |
| --- | --- | --- |
| 自由环绕 | [镜头穿过屋顶](./reviews/05-orbit-before.jpg) | [实测几何高度并缓升越过屋脊](./reviews/05-orbit-after.jpg) |
| 无浮点颜色缓冲 | [灯光层次损失](./reviews/05-standard-before.jpg) | [调整 8 位缓冲下的高光曲线和泛光](./reviews/05-standard-after.jpg) |
| 北极车站 | [侧墙与月台空旷](./reviews/05-station-before.jpg) | [加入站钟、山墙铭牌、长椅、花饰与行李](./reviews/05-station-after.jpg) |
| 竖屏点灯 | [列车调位时前景可见车厢](./reviews/05-train-before.jpg) | [靠近第一圈灯串，跟随灯光升到树顶](./reviews/05-train-after.jpg) |
| 竖幅长祝福 | [文字与烟花重叠](./reviews/05-letter-before.jpg) | [按实际排版高度移动导出取景框](./reviews/05-letter-after.jpg) |

演出会让机车在画面外准备入场，再从约第 13 秒开始加速。为复核这一转场，冻结天气和灯光，分别在 960 × 540、720 × 540、375 × 812、1260 × 540 下测试 29 个沿线位置。将 4.15 秒调位前一帧的画面与预定位置的画面逐像素比较。四种尺寸中，RGB 三通道绝对差之和大于 28 的像素均为 0。

### 安装、操作与保存

| 项目 | 实测覆盖范围 |
| --- | --- |
| 树编辑 | 17 个模型、12 个取景方向。鼠标拖动、半透明预览、点击挂点、重新定位、角度和尺寸、随机、清空、灯色和灯效、撤销重做及刷新恢复。 |
| 设施与场景 | 在三维画面中拾取火车与摩天轮。试听汽笛，切换机位、速度、追逐灯、风雪、音量、全屏和清屏。钟楼、雪人、鹿与邮筒分别检查。 |
| 触摸 | 在 Chrome 触摸模拟中检查 12 个尺寸，最小 320 × 568，最大 1366 × 768。另用触摸事件验证拖放、转动和双指缩放。 |
| 长文字 | 9 种横竖比例，混合中文、英文、换行与表情。568 × 320 的长祝福正文由约 6.1 像素提升至 11.0 像素。纪念图输出前后精确比对相机投影。 |
| 导出 | 断开测试浏览器网络后从本机打开，导出横版 3840 × 2160、竖版 1183 × 2560 的照片和贺卡。互动 HTML 用第二个浏览器配置重新打开，核对天气、祝福和装扮。再次编辑另存并检查存档互不覆盖。 |
| 长时间操作 | 7 个循环中合计 35 次画质切换，穿插更换挂件、反复撤销重做、重建灯串及离屏导出。在相同状态下，Three.js 报告 166 份几何、26 张贴图、59 个着色程序，7 次读数相同。 |
| 异常恢复 | 检查损坏或禁用本地存储、禁用浮点颜色缓冲，以及模拟 WebGL 上下文丢失与恢复。刷新后仍保留特意清空的树和关闭的降雪。 |

### 轨道与镜头

- 铁轨长约 87.504 米。以 6 厘米步长沿轨道取样，同时检查 792,851 个场外模型顶点与车厢、吊舱的扫掠区域，未发现这些样本侵入。
- 从广场前、车站、集市、湖畔分别进入和退出车头与跟拍镜头。沿线每隔一米出发一次。按每秒 30 次计算，0.4 倍、原速、2 倍合计 335,614 帧，检查车厢包围盒、隧道内壁、钟楼、主树、轮架与吊舱近似边界。未发现样本相交。相邻采样间最大转角 6.43°。
- 七个机位各手动环绕一圈，每圈 720 步，最大单步转角约 1.07°。另逐张查看树前和全镇各 12 个角度。数值检查是离散抽样，无法覆盖任意连续的手动操作。
- 使用 Three.js 重新载入 [小镇 GLB](../assets/scene/Christmas-Wonderland.glb)，检查主场景、车站、全景三个机位。模型含 1,256 个网格节点、970,665 个三角面和 1,809 颗实体灯珠。17 个[单件挂件](../assets/ornaments/)单独读回并核对几何与材质。


## 帧率与声音

在 Apple M5 的 macOS 电脑上使用 Playwright 驱动无头 Chrome 159，WebGL 2 由 ANGLE Metal 执行。触控和手机尺寸使用同一台电脑模拟。没有在独立的 iPhone、Android 设备、Safari 或 Firefox 上测量。下表是这一环境下的观察值，实际性能随显卡、驱动、屏幕尺寸、功耗与其他应用负载变化。

### 四档画质

本地文件离线运行，1440 × 900 视口，设备像素比 1。保留界面、音乐、雪和交通。初次加载记录到就绪约 632 毫秒。各档等待 2.18 秒后连续取样 6 秒，采样时不截图。绘制次数和三角面取自各档最后一帧，包含后期绘制。

| 档位 | 实际绘制尺寸 | 抗锯齿 | 平均帧率 | 帧间隔第 95 百分位 | 绘制次数 | 三角面 |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 低 | 1152 × 720 | 边缘滤波 | 60.0 | 16.7 ms | 124 | 605,449 |
| 中 | 1440 × 900 | 边缘滤波 | 60.0 | 16.8 ms | 123 | 671,009 |
| 高 | 1829 × 1143 | 4× MSAA | 60.0 | 16.8 ms | 130 | 1,089,909 |
| 极致 | 2405 × 1503 | 4× MSAA | 60.0 | 16.8 ms | 138 | 1,216,823 |

### 点灯时序与渲染负载

离线版在截图与计时并行时测得演出时长约 25.998 秒。独立测量帧时间时，从第 0.15 秒取样至第 26 秒，不进行图像读回和跨进程轮询。表中数据是最终复测，原始统计和较早的测试都保留在[测量记录](./measurements.json)中。

| 视口 | 档位 | 平均帧率 | 第 95 百分位 | 最长间隔 |
| --- | --- | ---: | ---: | ---: |
| 1440 × 900 | 高 | 60.0 | 18.4 ms | 18.8 ms |
| 1920 × 1080 | 高 | 60.0 | 18.3 ms | 18.7 ms |
| 390 × 844，触控模拟，DPR 3 | 中 | 60.0 | 18.3 ms | 19.7 ms |

较早的 1920 × 1080 测试曾出现平均 42.5 帧和个别超过 100 毫秒的长帧。对比空载和不同绘制尺寸，发现图形队列积压时的停顿。于是将动态分辨率扩展至演出阶段，只在重复慢帧时降低渲染负载。最终表格里的三次演出都保持了初始像素比，不能把改善完全归因于自适应逻辑。

另用受控帧间隔验证降档与恢复。模拟 21 帧负载，高档缓冲从 1829 × 1143 降至 1280 × 800，重新连续输入顺畅帧后恢复到起始尺寸。检查降档时镜头、转场进度、挂饰和用户偏好未变，并验证临时高分辨率照片仍可正常渲染。

### 原声与演出短片

用 AudioWorklet 记录程序压缩器后的双声道输出。采样率 48 kHz，30 秒共 1,440,000 个立体声采样帧，未发现丢块。汽笛测得在演出开始后约 12.992 秒。配套预览短片使用实际 WebGL 渲染逐帧采集，包含 1.5 秒片头、26 秒演出与 2.5 秒尾声。视频为 1920 × 1080、每秒 60 帧，共 1,800 帧。成片做了完整解码检查，回听混音，测得约 −17.6 LUFS，真峰值约 −1.8 dBTP。短片作为单独文件提供，网页运行无需读取视频。

## 如何复验

在项目根目录准备 Node.js、npm 依赖和本机 Chrome。若系统使用其他已安装的 Playwright Chromium 通道，可设置 `CHROME_CHANNEL`。截图和中间数据默认写入 `.review/`。浏览器使用新的临时配置，不读取已有浏览会话。`--offline` 直接打开本机单文件并禁用测试浏览器的网络。

```sh
npm ci
npm test
npm run build
node scripts/ornaments.mjs --check
node scripts/review.mjs gallery --size=1920x1080 --offline
node scripts/review.mjs album --offline --touch
node scripts/review.mjs angles --offline
node scripts/review.mjs macro --offline
node scripts/review.mjs editing --offline
node scripts/review.mjs operate --offline
node scripts/review.mjs neighbours --offline
node scripts/review.mjs mobile --size=390x844 --dpr=2 --touch --offline
node scripts/review.mjs responsive --touch --offline
node scripts/review.mjs journey --offline
node scripts/review.mjs export --size=1920x1080 --offline
node scripts/review.mjs gift --size=1280x800 --offline
node scripts/review.mjs wishes --size=390x844 --touch --offline
node scripts/review.mjs staging --offline
node scripts/review.mjs clearance --offline
node scripts/review.mjs glide --offline
node scripts/review.mjs passages --speed=0.4 --offline
node scripts/review.mjs passages --speed=1 --offline
node scripts/review.mjs passages --speed=2 --offline
node scripts/review.mjs stability --size=1040x650 --offline
node scripts/review.mjs resilience --offline
node scripts/review.mjs adaptive --offline
node scripts/review.mjs benchmark --offline
node scripts/review.mjs pacing --size=1920x1080 --offline
```

如需核对声音或重新录制短片，在同一台机器按顺序执行下列两条命令。第二条需要带 H.264 和 AAC 编码器的 FFmpeg，可用 `FFMPEG_PATH` 指定可执行文件。声音采集仅接入本应用的混音总线。

```sh
node scripts/review.mjs score --offline
node scripts/review.mjs film --size=1920x1080 --offline
```

使用 `npm run preview` 启动生产站点后，可在另一终端把 `--offline` 换成 `--prod`。加载 GLB 的独立摄影棚需要 Vite 的开发服务器，详见[模型说明](../assets/scene/README.md)。
