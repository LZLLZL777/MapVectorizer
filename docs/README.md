# 智绘图源展示站

这是独立的静态成果展示网站，包含首页、处理流程、8 个 GIS 平滑成果案例和软件界面展示。网站文件都在本目录，案例图位于 `assets/cases`。

## 本地预览

在本目录打开终端，运行：

```powershell
python -m http.server 5173
```

然后在浏览器打开 `http://localhost:5173`。也可以使用 VS Code 的本地静态网页预览功能打开 `index.html`。

## 文件

- `index.html`：页面结构和文字。
- `styles.css`：视觉样式和移动端布局。
- `app.js`：案例列表、筛选与大图弹窗。
- `assets/cases`：8 张三列 GIS RGB 成果图。
- `assets/ui`：软件界面截图。

精修版：新增核心技术、GIS 界面、案例切换及返回顶部；移除外部字体请求，可离线展示。尚未发布到线上。
