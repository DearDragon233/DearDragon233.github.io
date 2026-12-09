# deardragon233.github.io

彭宇程（Yucheng Peng）的个人学术主页 — 中英双语、明暗双主题。

访问地址：<https://deardragon233.github.io>

## 设计

- 布局参考 [luka-homepage-template](https://github.com/wzsyyh/luka-homepage-template)（左侧固定个人栏 + 右侧内容列），动态流参考学术主页惯用的 News 形式
- 明暗双主题：默认暖黑 + 琥珀橙强调，可切纸质浅色；偏好存于 localStorage，支持 `?theme=dark|light`
- 双语切换：右上角 EN/中 按钮，偏好存于 localStorage，支持 `?lang=zh|en`
- 字体：标题 EB Garamond + Noto Serif SC；界面微字体使用系统无衬线栈
- 特性：侧栏导航滚动高亮（scrollspy）、经历条目展开/收起、滚动入场动画（尊重 prefers-reduced-motion）、移动端汉堡菜单、无障碍支持

## 目录结构

```
├── index.html        # 页面结构与全部双语内容
├── css/style.css     # 双主题设计令牌与全部样式
├── js/main.js        # 语言/主题切换、scrollspy、展开、动画
├── assets/avatar.jpg # 头像
└── favicon.svg       # 站点图标
```

## 修改内容

直接编辑 `index.html` 中对应的 `<span class="lzh">中文</span><span class="len">English</span>` 即可，推送后 GitHub Pages 自动更新。文案依据见项目根目录 `site-copy-academic.md`。

## License

内容 © Yucheng Peng。代码 MIT。
