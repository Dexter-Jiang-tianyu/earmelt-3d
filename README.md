# 耳语

长街上的一家采耳小店。虚构的 3D 休闲游戏，支持鼠标和触屏，游戏进度保存在浏览器本地。

此分支为 Render 静态站点试玩版。游戏文件位于 `public/`，音乐和字体按需加载。使用本分支的 `render.yaml` 部署，无须环境变量、数据库或后端服务。

[在 Render 部署](https://render.com/deploy?repo=https://github.com/Dexter-Jiang-tianyu/earmelt-3d/tree/render-eryu)

本地验证可执行 `python3 -m http.server 8080 --directory public`，再打开 http://localhost:8080/ 。
