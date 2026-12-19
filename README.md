# RuuI.

Playful, accessible motion presets for web interfaces. Sixteen small CSS animations, a tiny JavaScript replay helper, and no runtime dependencies.

**[Demo](https://ruu5lp.github.io/RuuI/)** `index.html` · [日本語](#日本語)

## Use from GitHub

Install directly from the public GitHub repository:

    npm install github:Ruu5LP/RuuI

Import the stylesheet once, then add a preset class:

    import "poko-motion/poko-motion.css";

    <div class="poko-pop">Hello!</div>

Available presets: `poko-pop`, `poko-bounce`, `poko-jelly`, `poko-wiggle`, `poko-float`, `poko-rise`, `poko-hop`, `poko-walk`, `poko-roll`, `poko-stretch`, `poko-breathe`, `poko-peek`, `poko-shiver`, `poko-swish`, `poko-blink`, and `poko-pulse`. Add `poko-loop` to repeat a motion, or use `poko-pressable` and `poko-liftable` for small interaction responses.

The demo features looping UI scenes with a penguin and a ghost.

## Replay a motion

Use the helper to replay a preset after an interaction. It removes other Poko presets from the same element before starting the requested one.

    import { playMotion } from "poko-motion";
    import "poko-motion/poko-motion.css";

    button.addEventListener("click", () => {
      playMotion(badge, "jelly");
    });

The helper returns the element, so calls can be chained. `stopMotion(element)` removes all Poko preset classes. Unknown preset names throw a `RangeError`.

## Tune the feel

Set CSS custom properties on a container or a single element:

    .notification {
      --poko-duration: 720ms;
      --poko-delay: 80ms;
      --poko-ease: cubic-bezier(0.2, 0.85, 0.25, 1);
    }

The defaults are 560ms, no delay, and a soft ease-out curve. Float and roll loops use four times the base duration by default; set `--poko-float-duration` or `--poko-roll-duration` to change their pace directly. Use `--poko-iterations` to override the iteration count. The `poko-loop` class sets it to `infinite`.

## Accessibility

CSS animations and transitions shorten when `prefers-reduced-motion: reduce` is active. The JavaScript helper checks the same preference and skips replaying the animation.

## Local demo

Run `npm ci` and `npm run dev` with Node.js 24. Open http://127.0.0.1:4187/ to load the gallery modules. The public site uses the same files without a build step.

## License

MIT. See [LICENSE](LICENSE).

---

## 日本語

Web UIに使える、軽量でアクセシブルなアニメーションプリセット集です。16種類のCSSアニメーション、小さな再生用JavaScript APIを提供し、実行時の依存パッケージはありません。

### GitHubから使う

GitHubリポジトリから直接インストールできます。

    npm install github:Ruu5LP/RuuI

スタイルシートを一度読み込み、要素にクラスを付けます。

    import "poko-motion/poko-motion.css";

    <div class="poko-pop">こんにちは！</div>

プリセットは `poko-pop`、`poko-bounce`、`poko-jelly`、`poko-wiggle`、`poko-float`、`poko-rise`、`poko-hop`、`poko-walk`、`poko-roll`、`poko-stretch`、`poko-breathe`、`poko-peek`、`poko-shiver`、`poko-swish`、`poko-blink`、`poko-pulse` です。`poko-loop` を追加すると繰り返し再生します。小さな操作反応には `poko-pressable` と `poko-liftable` を使えます。

ペンギンとおばけがUIに溶け込むループアニメーションを収録しています。

### 操作後に再生する

    import { playMotion } from "poko-motion";
    import "poko-motion/poko-motion.css";

    button.addEventListener("click", () => {
      playMotion(badge, "jelly");
    });

`playMotion` は同じ要素に付いている他のPokoプリセットを外し、指定した動きを再生します。戻り値は対象要素です。`stopMotion(element)` はPokoのプリセットクラスをすべて外します。未知のプリセット名を指定すると `RangeError` を返します。

### 動きの調整

CSSカスタムプロパティで速度や遅延を調整できます。

    .notification {
      --poko-duration: 720ms;
      --poko-delay: 80ms;
      --poko-ease: cubic-bezier(0.2, 0.85, 0.25, 1);
    }

既定値は560ms、遅延なし、柔らかいイーズアウトです。FloatとRollのループは既定で基準時間の4倍です。`--poko-float-duration` と `--poko-roll-duration` で個別に速度を指定できます。`--poko-iterations` で繰り返し回数を変更でき、`poko-loop` は `infinite` に設定します。

### アクセシビリティ

`prefers-reduced-motion: reduce` が有効な場合、CSSアニメーションとトランジションを短くし、JavaScript APIはアニメーションの再生をスキップします。

### デモ

Node.js 24 で `npm ci`、`npm run dev` の順に実行し、http://127.0.0.1:4187/ を開きます。GitHub Pages ではビルド不要です。

### 開発ガイド

- `src/` は利用者向けの JS・CSS ライブラリです。
- `gallery/main.js` は一覧・絞り込み・再生、`notebook.css` は見た目を管理します。
- `gallery/scenes/` はカテゴリごとの作品集です。既存カテゴリへの追加は該当ファイルの scenes に作品を追加します。新カテゴリは `gallery/catalog.js` にも登録します。
- 作品の `id` は全カテゴリで一意の正整数です。コピー済み CSS と対応するため、並べ替えても変更しません。`label` は作品名、`period` はミリ秒、`draw` は 200 × 160 の座標で 1 フレームを描く関数です。`t` は 0 以上 1 未満で一周します。
- `gallery/drawing.js` はプレビューと `gallery/export.js` の CSS 書き出しに共通の描画処理です。

`npm run lint` で静的解析、`npm run format` で整形、`npm run check` で整形・静的解析・インポート順を確認します。

### ライセンス

MIT。詳細は [LICENSE](LICENSE) を参照してください。

