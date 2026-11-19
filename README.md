# MapVectorizer

MapVectorizer 是面向颜色分区地图的 Windows 桌面工具，可在指定研究区内识别主色、恢复被文字和线划打断的色块，并将处理结果导出为 GIS 矢量数据。项目目前提供两个可下载版本：**V1.9 轻量版**和**Studio V3.1 图形界面版**。

## 选择版本

| 版本 | 适合谁 | 主要特点 | 下载 |
| --- | --- | --- | --- |
| **V1.9 轻量版** | 希望使用原有简洁操作流程的用户 | 研究区选择、主色识别、道路拾色、栅格恢复与 GIS 导出 | [下载 V1.9](https://github.com/LZLLZL777/MapVectorizer/releases/tag/v1.9) |
| **Studio V3.1** | 希望在统一、清晰的界面中完成完整流程的用户 | 全新 PySide6 界面与浅色/深色主题；主色和道路各自的禁区；参数导入导出；主色与道路成果可分别选择进行 GIS 导出 | [下载 Studio V3.1](https://github.com/LZLLZL777/MapVectorizer/releases/tag/v3.1) |

两个版本均保留在 Releases 中，可按自己的操作习惯选择。Studio V3.1 是当前较新的图形界面版本；V1.9 安装包没有被替换。

## 主要功能

- 矩形、多边形或全图研究区选择
- 候选主色识别，按类别设置容差、优先级和扩张速率
- 多类道路拾色；一类道路可包含多种原图颜色，并设置独立的成果显示颜色
- 纯主色与主色加道路两种恢复结果，以及栅格图和运行报告
- Studio V3.1 支持按主色或道路类别设置禁区，并可使用二级 ROI 限制道路恢复范围
- Studio V3.1 支持选择仅导出主色、仅导出主色加道路或同时导出两套 GIS 成果

## 下载与启动

前往对应版本的 Release 页面，在 **Assets** 中下载完整 ZIP：

- **Studio V3.1：** `MapVectorizer_Studio_V3_1_Windows.zip`。完整解压后运行 `MapVectorizer_Studio_V3_1.exe`。
- **V1.9 轻量版：** `MapVectorizer_SuperLite2.zip`。完整解压后运行 `MapVectorizer_SuperLite2.exe`。

请保留压缩包解压后的完整目录结构，不要只复制 EXE。软件面向 Windows 10/11；首次运行或处理大图时可能需要等待。建议先选一个较小的研究区检查颜色与道路设置，再处理整张图。

## 使用手册

[V1.9 图文使用手册](docs/MapVectorizer_V1.9_使用手册.pdf) 已放在仓库中。Studio V3.1 的操作以“打开图件 → 绘制 ROI → 识别主色 → 配置道路 → 运行恢复 → 选择 GIS 导出内容”为主线。

## 使用提示

GIS 导出的 SHP 使用图像像素坐标。若要与真实地理数据叠加，需要在 GIS 软件中另行进行地理配准。重复使用同一输出目录时请留意覆盖提示，避免把旧成果当作新结果。

## 作者

梁子林 · 广东工业大学
