# 广工三维校园

广东工业大学大学城校区的非官方交互模型。双击打开 [docs/index.html](docs/index.html) 即可离线浏览，需要支持 WebGL 2 的浏览器。

![校园全景](preview.jpg)

拖动旋转，右键拖动平移，滚轮缩放。触屏上单指平移，双指缩放和旋转。选中地标或输入“教一”“图书馆”等地点名可以飞到对应位置。展开左下角地图后点击定位。

## 数据与范围

参照广工发布的[大学城校区平面图](https://www.gdut.edu.cn/info/1899/9554.htm)手工概括空间布局，部分地名参照[2026 年命名公告](https://www.gdut.edu.cn/info/1715/23413.htm)。交互参考[中大东校园三维导览](https://sysu3d.ssemarket.cn/index.html)。三维几何和地面纹理由代码生成。建筑外观、层数、宿舍编号、道路和绿化均为近似表达，未覆盖所有新建楼宇，不能用于实地导航。

## 开发和发布

使用 Node.js 22.12+，运行 `npm ci` 和 `npm run dev`。模型在 `model.js`，镜头与交互在 `main.js`。

运行 `npm run build` 生成独立页面，使用本机 Chrome 运行 `npm test` 验证。GitHub Pages 使用 main 分支的 /docs 目录，修改源码后需重新构建并一并提交产物。
