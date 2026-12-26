---
title: 表示確認ページGaloisです
date: 2026-11-05
category: [math]
<!-- draft: true -->
---

表示の確認用のページです。

> テキスト引用引用引用なんでもあり何でもあり Je ne connais pas la liberté ああ勿忘草わすれなぐさ
>
> > `etale site`
> > >
> > >あ
>
> — 引用元著者名

```python
import os

def greet(name):
    print(f"Hello, {name}!")

greet("Catppuccin")
```

$$
\sum_{k=0}^{n} \binom{n}{k} x^{k} y^{n-k} = (x+y)^{n}
$$

## 定理と証明

$L/K$ を有限ガロア拡大とし，$G = \Gal(L/K)$ とおく。

<div class="theorem">

中間体 $E$ に部分群 $\Gal(L/E)$ を，部分群 $H \le G$ に固定体 $L^{H}$ を対応させる写像は，$K \subset E \subset L$ をみたす体 $E$ の全体と $G$ の部分群の全体のあいだの，包含関係を逆にする全単射を与える。**これは正しい()** *ああ体((* ***by definition!***

</div>

この定理の証明はここでは省き，次の簡単な事実だけ確かめておく。

<div class="proposition">

$K \subset E \subset E' \subset L$ ならば、$\Gal(L/E') \subset \Gal(L/E)$ である。

</div>

<div class="proof">

$\sigma \in \Gal(L/E')$ は $E'$ の元をすべて固定する。$E \subset E'$ だから，$\sigma$ は $E$ の元もすべて固定する。よって $\sigma \in \Gal(L/E)$ である。

</div>

<div class="remark">

幅の広い式は，画面からはみ出さずに，その式の中だけ横にスクロールできる。

$$
\prod_{p \,:\, \text{prime}} \frac{1}{1-p^{-s}} = \sum_{n=1}^{\infty} \frac{1}{n^{s}} = \zeta(s) \quad (\mathrm{Re}\, s > 1),\qquad \zeta(2) = \frac{\pi^{2}}{6} = 1.6449\ldots, \qquad H_q(S^n,\mathbb{Z}) \simeq H_{q-1}(S^{n-1}, \mathbb{Z}), \qquad asdfgbgfgfesdg
$$

適当な数式でござる。

</div>

<div class="example">

étale siteをオープンしましたー

</div>
