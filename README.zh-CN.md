# Shuffle UI

[English](README.md)

这个项目包含一套歌单卡片和一份 12 页的互动演示。你可以先打乱十首歌的顺序，再试着把同一位歌手的歌隔开，最后用一万次模拟验证算出的概率。

## 开始使用

解压后，用浏览器打开根目录的 [index.html](index.html) 查看卡片。点击 **Open the interactive presentation** 进入演示，也可以直接打开 [演示首页](examples/deck/index.html)。两个示例都能离线运行，无需安装依赖。

| 操作 | 效果 |
| --- | --- |
| 右方向键或空格 | 播放下一步动画，当前页放完后翻页 |
| 左方向键 | 返回上一步 |
| 上、下方向键 | 直接切换到上一页或下一页 |
| Q、F、? | 分别打开目录、切换全屏、查看快捷键 |

第 2 页可以对比 **Shuffle** 和 **Separate T**。第 10 页先显示一次预录结果，点击 **Run 10,000** 后会重新模拟。第 11 页可以拖动滑块，观察同一位歌手的歌曲数量怎样影响连播概率。

## 复用歌单卡片

```html
<link rel="stylesheet" href="shuffle.css">
<div class="shuffle-row" style="--size:140px">
  <figure class="shuffle-card" style="--tone:#24e279">
    <img class="figure-img" src="examples/deck/art/T1.svg" alt="Green record">
    <figcaption class="figure-caption">T1</figcaption>
  </figure>
</div>
```

把图片路径和替代文字换成自己的内容即可。用 `--size` 设置卡片大小，用 `--tone` 和 `--rim` 调整颜色和边框宽度。单独使用卡片时无需加载 JavaScript。

## 洗牌和检测连播

在项目根目录启动 Node.js 后，可以试试下面的代码。浏览器中用 script 标签引入 [src/shuffle.js](src/shuffle.js)，通过 `window.ShuffleUI` 调用同一组函数。

```js
const { mix, pairs } = require('./src/shuffle.js')
const songs = ['T1', 'T2', 'J1', 'T3']
console.log(pairs(songs)) // [0]
console.log(mix(songs))
```

`mix` 返回打乱顺序后的副本，原数组保持不变。`pairs` 返回每组相邻 T 歌曲的起始下标，下标从 0 开始。连续三首 T 会找到两组相邻歌曲，但模拟时这一次洗牌只计一次。

## 为什么概率是六分之五

十首歌各播放一次，所有顺序等可能，最后一首播完就停止。四首 T 在十个位置里有 210 种放法。先排好另外六首，算上首尾，一共有七个空位。选出四个不同的空位，每个放一首 T，就得到 35 种没有连播的位置组合。因此有 175 种至少连播一次，概率是 175/210，也就是 5/6。

## 文件结构

| 文件 | 修改内容 |
| --- | --- |
| [shuffle.css](shuffle.css) | 卡片布局、颜色和编号样式 |
| [src/shuffle.js](src/shuffle.js) | 洗牌、插空和组合计数 |
| [deck.js](examples/deck/deck.js) | 演示文案、按钮和模拟 |
| [deck.css](examples/deck/deck.css) | 页面布局与打印样式 |
| [art/](examples/deck/art/) | 本地 SVG 插图 |

## 运行测试

使用 Node.js 18 或更高版本，在项目根目录运行 `node tests/shuffle.test.js`。[测试脚本](tests/shuffle.test.js) 会枚举全部 210 种位置组合，并检查隔开 T 后是否保留了每一首歌。

## 许可证

采用 [MIT 许可证](LICENSE)。卡片样式改编自 [Bootstrap Figure 组件](https://github.com/twbs/bootstrap/blob/v5.3.3/scss/_images.scss)。
