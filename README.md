# Shuffle UI

[简体中文](README.zh-CN.md)

Shuffle UI provides reusable playlist cards and a 12-slide interactive lesson on permutations and probability. Shuffle ten tracks, move songs into gaps, then compare the result of 10,000 trials with the exact probability.

## Quick start

Open [index.html](index.html) locally to try the cards. Select **Open the interactive presentation** or open [the deck](examples/deck/index.html) directly. Both examples run offline without installation.

| Control | Action |
| --- | --- |
| Right arrow or Space | Advance one animation step, then move to the next slide |
| Left arrow | Go back one step |
| Up / Down | Skip to the previous or next slide |
| Q / F / ? | Open the slide list, toggle full screen or show shortcuts |

On slide 2, compare **Shuffle** with **Separate T**. On slide 10, click **Run 10,000** to replace the recorded result with a new simulation. On slide 11, move the slider to change the number of T tracks.

## Use a playlist card

```html
<link rel="stylesheet" href="shuffle.css">
<div class="shuffle-row" style="--size:140px">
  <figure class="shuffle-card" style="--tone:#24e279">
    <img class="figure-img" src="examples/deck/art/T1.svg" alt="Green record">
    <figcaption class="figure-caption">T1</figcaption>
  </figure>
</div>
```

Change the image path and alt text to use your own artwork. Set `--size` on the row, then adjust `--tone` and `--rim` on each card to change its color and border width. Cards work without JavaScript.

## Shuffle and detect pairs

Run this example from the project root in Node.js. In a browser, load [src/shuffle.js](src/shuffle.js) with a script tag and use `window.ShuffleUI`.

```js
const { mix, pairs } = require('./src/shuffle.js')
const songs = ['T1', 'T2', 'J1', 'T3']
console.log(pairs(songs)) // [0]
console.log(mix(songs))
```

`mix` returns a shuffled copy. `pairs` returns the zero-based start of each adjacent pair of IDs beginning with T. Three consecutive T tracks produce two pairs, but the simulation counts that shuffle only once.

## Why the probability is 5/6

Each track plays once, every order is equally likely and the playlist ends after track ten. There are 210 ways to choose four positions for the T tracks. The six remaining tracks leave seven gaps, including both ends. Choosing four different gaps gives 35 patterns without a pair. That leaves 175 out of 210 patterns with at least one pair.

## Project files

| Path | What to edit |
| --- | --- |
| [shuffle.css](shuffle.css) | Card layout, colors and captions |
| [src/shuffle.js](src/shuffle.js) | Fisher–Yates shuffle, gap selection and counting |
| [deck.js](examples/deck/deck.js) | Slides, controls and simulation |
| [deck.css](examples/deck/deck.css) | Slide layout and print styles |
| [art/](examples/deck/art/) | Local SVG illustrations |

## Tests

Run `node tests/shuffle.test.js` from the project root with Node.js 18 or later. The [tests](tests/shuffle.test.js) check all 210 position patterns and verify that separated shuffles preserve every track.

## License

[MIT](LICENSE). The card styles adapt the [Bootstrap figure component](https://github.com/twbs/bootstrap/blob/v5.3.3/scss/_images.scss).
