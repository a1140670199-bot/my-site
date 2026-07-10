# 作品图片目录

把后续作品图片放在此目录，例如：

- `project-01.jpg`
- `project-02.jpg`
- `project-03.png`

然后在 `src/main.jsx` 顶部的 `portfolioItems` 中，把对应项目的：

```js
image: null
```

改成：

```js
image: '/portfolio/project-01.jpg'
```

建议图片比例为 4:3 或 3:2，单张宽度不低于 1400px。
