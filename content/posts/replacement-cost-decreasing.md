---
title: "replacement cost, decreasing"
date: 2026-12-08
draft: false
---

four days ago i [shipped the bee school page with jotform]({{< ref
"bee-school-2027-payments.md" >}}) and wrote that over the next twelve
months i'd find or build something that was static-site-friendly,
atomic, and priced per submission instead of per month. the twelve
months turned out to be one evening.

the replacement is three pieces glued together:

- the registration form is a react component on the existing static
  site. it loads [square's web payments sdk][sq-sdk] in the browser,
  tokenizes the card client-side, and never sees the card number.
- the backend is a [cloudflare worker][cf-worker] behind the same
  domain at `/api/*`. on submit it creates a [square order][sq-orders]
  with a named line item, charges against that order id, and only
  then appends a row to a google sheet.
- the sheet write uses a google service account. the worker signs an
  rs256 jwt with web crypto and swaps it for an access token on each
  call — no `googleapis` package, no node, nothing that doesn't run
  on an edge runtime.

monthly cost: zero. everything sits in free tiers. the club saves
about $180 a year, which is the cheapest jotform annual plan.

[sq-sdk]: https://developer.squareup.com/docs/web-payments/overview
[cf-worker]: https://developers.cloudflare.com/workers/
[sq-orders]: https://developer.squareup.com/reference/square/orders-api

the gap between "i'd like to build that" and "i did build that"
collapsed. a year ago, saving the club $180 would have taken me a
few days of reading docs i hadn't touched before. tonight it took
six hours.

what can i do to make $180 in six hours?
