---
title: "dynamic lightning addresses on your own domain"
date: 2026-12-05
draft: false
---

making `pay@htlc.dev` work is one static file. making *every* name
work — `alice`, `bob`, anything — takes one more piece.

a lightning address looks like an email — `alice@htlc.dev` — and the
protocol is just a two-step http dance. the sender's wallet fetches a
json blob at `https://htlc.dev/.well-known/lnurlp/alice`, pulls a
`callback` url out of it, and posts an amount there. the callback mints
a bolt11 invoice. that's it.

so step one on a static site: drop a file at
`static/.well-known/lnurlp/pay`, point its `callback` field at a real
backend, and `pay@htlc.dev` resolves. one name, one file.

the backend i picked is **wallet of satoshi**. it comes with a lightning
address of its own — `awesomemyth734@walletofsatoshi.com` — and i just
reused its callback url from my own domain. zero added fees, zero infra,
custodial, and *that's fine for this*. i'm receiving tips, not holding
anyone else's money and not running a business. the upside is bounded,
so the downside should be too. hosted custodial caps the loss at
"what's in the wos account" — the right shape for a tip jar.

the problem shows up the moment you want more than one name. static
files don't do wildcards — i'd have to pre-commit every handle anyone
might guess. and github pages can't help. it's deliberately a *dumb
static file server*: no redirect config, no rewrite rules, no edge
functions. it's been this way since 2008 and they don't invest in it.
the usual escape hatch is a platform with an edge layer — netlify,
vercel, or cloudflare pages. i picked **cloudflare workers**.

a worker is a function that runs at every cloudflare pop before the
request touches an origin. the one for htlc.dev reads the local-part
out of the url, injects it into the lnurl-pay metadata string, and
returns a fresh json response. about twenty lines of javascript. the
free tier covers 100k requests a day — more than this will ever need.

it's free, it works, and it can be extended.

---

**try it** — send a sat to `anything@htlc.dev`.
