# 视频素材放置说明

将三个视频及封面放在本目录，例如：

- `video-01.mp4` / `poster-01.jpg`
- `video-02.mp4` / `poster-02.jpg`
- `video-03.mp4` / `poster-03.jpg`

然后在 `src/main.jsx` 的 `videoItems` 中填写：

```js
poster: '/videos/poster-01.jpg',
src: '/videos/video-01.mp4'
```

网页会自动使用封面，并在点击卡片后于弹窗内播放对应视频。
