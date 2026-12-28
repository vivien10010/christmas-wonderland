# Christmas Wonderland · 圣诞挂件

这里有 17 个独立的 glTF 2.0 二进制模型。每份 GLB 都包含几何、法线、线性顶点色和 PBR 材质，无需外部贴图。模型沿用小镇的原始尺寸，单位为米，Y 轴朝上，正面朝向 +Z。

| 分类 | 文件 |
| --- | --- |
| 绯红、鎏金、银白和水晶球 | `red.glb`、`gold.glb`、`silver.glb`、`crystal.glb` |
| 蝴蝶结、铃铛、姜饼人、拐杖糖 | `bow.glb`、`bell.glb`、`ginger.glb`、`cane.glb` |
| 雪花、小星星、驯鹿、礼盒 | `flake.glb`、`star.glb`、`deer.glb`、`gift.glb` |
| 彩灯和丝带样段 | `lights.glb`、`ribbon.glb` |
| 五角星、八芒星、冰晶星冠 | `topper.glb`、`sunburst.glb`、`iceStar.glb` |

[模型索引](./index.json) 逐件记录中英文名称、XYZ 尺寸、顶点与三角面数量，以及材质参数。

## 导入与外观

在 Blender 中选择「文件 → 导入 → glTF 2.0」，切到「材质预览」查看顶点色与金属反射。Three.js 项目可通过 `GLTFLoader` 加载。请为场景配置环境照明，金属球会反射新场景的环境贴图。

彩灯和丝带采用装饰库的原始曲线样段。游戏内的绕树曲线、挂线、摇摆、闪烁与泛光由运行时生成。静态模型保留了水晶球的透明外层，用四种自发光材质区分彩灯，并按比例压缩星冠的 HDR 色值。金属表面使用可选的 `KHR_materials_clearcoat` 清漆扩展，降低了高光强度。

## 从项目源码重新导出

安装项目依赖后，在项目根目录执行 `node scripts/ornaments.mjs`。脚本直接读取 `src/tree/` 的全精度模型，导出后使用 Three.js 重新加载每个文件，核对几何、尺寸和材质。执行 `node scripts/ornaments.mjs --check` 可只核对现有文件。
