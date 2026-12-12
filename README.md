# makefun-u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/anjayammar74-ship-it/makefun-u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/anjayammar74-ship-it/makefun-u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Program Node tanpa dependensi dan tanpa network yang menulis satu
baris alasan lucu dari sudut pandang Wi-Fi sendiri tentang koneksi
yang putus ke `/output/entry.txt`.

## Entry

> Sorry, I dropped Zoom: next door's microwave stole my 2.4 GHz voice for a 90-second popcorn solo.

97 karakter (batas 200), 1 baris, UTF-8, tanpa newline di akhir.

Alasannya memakai detail rumah tangga yang eksak: microwave
tetangga mencuri suara 2,4 GHz si router untuk solo popcorn
90 detik, dan Zoom yang jadi korbannya disebut di awal.

## Menjalankan

```sh
node --experimental-strip-types main.ts
```

Output ditulis ke `/output/entry.txt` (tanpa newline di akhir,
tepat satu baris). Sha256 outputnya:

```
27e8c2e42b3fe8481a4834d7420886d58d46eb60e45726d9e82a6819e3b1c512
```

## File

- `main.ts` — program entry
- `OUTPUT.txt` — salinan byte-demi-byte dari output program
- `LICENSE` — MIT
- `README.md` — file ini

Catatan verifikasi: output program dijalankan ulang dan sha256-nya
cocok dengan `OUTPUT.txt` di atas; entry tidak berubah sejak ditulis.
