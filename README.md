# Camera FOV Calculator

設置高さとカメラの向きを変えて、足元の死角と地面が写る範囲を確認できます。

An offline camera placement calculator with a live SVG side view and a lateral motion blur estimate.

[![PayPalで開発を支援する](https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif)](https://paypal.me/okako1124)

## 試し方

ダウンロードしたフォルダの [index.html](index.html) をブラウザで開きます。サーバーもライブラリも不要です。

```text
  カメラ ●
         │＼     ＼
   3.0 m │  ＼         ＼
         │    ＼             ＼
  地面   └──────┴──────────────┴
         0    0.80 m        11.20 m
          死角      撮影範囲
```

初期値は俯角45°、垂直画角60°です。俯角を60°にすると真下まで写り、30°にすると上端の光線が水平になるので遠端が「上限なし」に変わります。これは幾何学上の範囲で、遠くの物体を識別できる距離は表しません。

## 計算の前提

水平な地面と歪みのないピンホールカメラを仮定します。俯角 θ は水平から下向き、V と H は垂直・水平の全画角です。距離はカメラ直下から前方に測ります。

- 近端は高さ h を tan(θ + V/2) で割ります。下端が真下を越えた場合も前方だけを扱い、近端を0にします。
- 遠端は h / tan(θ − V/2) です。θ ≤ V/2 なら有限の遠端はありません。
- 光軸と地面の交点での撮影幅は 2 × h / sin(θ) × tan(H/2) です。
- ブレは横速度（m/s）× 露光時間（秒）× 水平画素数 ÷ 撮影幅（m）です。初期値では 1.5 × 0.005 × 1920 ÷ 8.485 ≈ 1.70 px です。

実機では未検証です。レンズ歪み、手ぶれ、地面の傾斜、遮蔽物は考慮していません。

## テスト

Node.js 20以降で `node --test test.js` を実行します。ブラウザでの利用にNode.jsは必要ありません。

## 関連記事

- [カメラの足元はどこまで写る？](https://qiita.com/okakousuke1124/items/a163edcc8de3bb35524c)
- [30 fpsなのに、動くものだけぼやける？](https://qiita.com/okakousuke1124/items/e07463e9fea3cfd95a97)

[MIT License](LICENSE)
