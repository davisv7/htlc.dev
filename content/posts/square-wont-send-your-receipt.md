---
title: "square won't send your receipt"
date: 2026-12-11
draft: false
---

a few days after [replacing jotform]({{< ref "replacement-cost-decreasing.md" >}}) with our own square + cloudflare worker stack, nobody was getting receipts.

the atomic flow we'd just built was cleaner than jotform in every way except one: the thing that used to happen automatically — "here's your receipt" landing in the buyer's inbox — had quietly stopped.

the square payments api accepts a `buyer_email_address` field. half the integration guides on the internet imply this triggers an email receipt. it does not. not for raw api charges. square's auto-receipt opt-in lives inside square-hosted flows — pos, checkout, payment links — where the buyer taps a button. if you built your own card form, you're on your own for the email.

the fix took about an hour. half of it looking for a dashboard toggle that doesn't exist. the other half in the customers api hoping for a programmatic opt-in flag that also doesn't exist. then it clicked: the api already hands you a `receipt_url` on every completed payment. square has rendered a receipt page for you. you just have to deliver the link.

## resend

the free tier covers 3,000 emails a month. we'll use maybe three hundred, in bursts, once a year. sending from a cloudflare worker is one `fetch`:

```ts
await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${env.RESEND_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    from: env.RESEND_FROM_EMAIL,
    to: [attendee.email],
    subject: "your bee school receipt",
    text: `here's your square receipt: ${payment.receipt_url}`,
  }),
});
```

three dns records, four minutes. no smtp, no rate-limit anxiety, no monitoring.

## piece by piece

the club website is a static page on free hosting. we glued card payments onto it for free. then a worker. then google sheets. now resend.

none of it costs us anything. all of it works. piece by piece a boring static site is becoming a full application for exactly zero dollars a month.
