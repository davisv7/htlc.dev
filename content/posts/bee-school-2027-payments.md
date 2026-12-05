---
title: "paying for bee school online"
date: 2026-12-04T16:00:00-05:00
draft: false
---

The [2027 Bee School](https://rutherfordcountybeekeepers.com/bee-school-2027) dates got announced, which meant it was time to update the registration page. A year ago nobody wanted to pay online — people
preferred mailing a check or handing cash over at the first class — so the
site was basically a static flyer with an address on it. This year the
priority flipped. We want online payments to be the default.

The site is a static site on GitHub Pages, which rules out anything with a
backend of its own. The actual problem turned out to be atomicity: you
don't want someone to submit the form without paying, or pay without
submitting the form. One without the other is worse than neither.

I ended up going with JotForm. Three reasons:

- Square integration for the payment leg
- Google Sheets integration so the registrar gets a live roster without
  anyone copy-pasting rows
- An embeddable widget that lets the form live inline on our page instead
  of bouncing people to a third-party domain

The trade-off is pricing. JotForm is a monthly subscription regardless of
how many people actually register, which is annoying for something that
only sees real traffic once a year. Payable Forms charges a percentage per
submission instead, which maps much better to a seasonal class. On paper
that's the one you'd pick.

The catch is that Payable Forms doesn't give us atomicity.

So for 2027: ship with JotForm and eat the subscription. Over the next
twelve months, find or build something that's static-site-friendly,
atomic, *and* priced per submission instead of per month.
