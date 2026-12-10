---
title: "the most underpriced overpriced router"
date: 2026-12-09
draft: false
---

i paid five dollars for this device at a yard sale. the orbic speed
rc400l, a verizon mifi puck. black, rounded, 128x128 color lcd that
shows the signal bars. ebay has them for twenty. amazon lists them
new around a hundred. the going rate suggests broken-out-of-contract
hardware with a dim aftermarket. the going rate is wrong.

what the puck actually is: a qualcomm cortex-a7 running a full linux
3.18 kernel, 160 mb of ram, a cellular modem bolted on, and a tiny
color display driven by a framebuffer. verizon's firmware ships a
locked-down web admin that lets you change the wifi password.
everything else the hardware can do, the firmware politely does not
expose.

this is the gpu-with-hidden-vram pattern. the silicon is capable;
the firmware draws a smaller box around it; you pay for the smaller
box. except on the rc400l the fence is particularly easy to climb
over, because once you've got a shell the whole linux distribution is
sitting there asking what you'd like to do.

i've been climbing. a running list of what the device can actually
do, once you stop asking verizon for permission: an ssh server with
real keys. a qr code of the wifi password so guests scan their phone
instead of typing. a dns ad blocker. a usb console. this week's one
was wireguard in the linux kernel.

there are easy ways to put wireguard on a thing like this. userspace
implementations exist in rust and go, and either of them would've
been a few hours of cross-compiling. they top out well above what
this device's cellular uplink can push, so on paper, throughput-wise,
you cannot tell them apart from the kernel module.

the catch is ram. the kernel module costs about fifty kilobytes of
resident memory. the rust userspace costs about fifteen megabytes.
on a device with ninety-seven megabytes of usable ram, fifteen
megabytes is real. it's a captive portal that gates the wifi behind
a lightning payment. it's a signal-strength logger that keeps a week
of history in memory. it's a sip user-agent so the puck takes voip
calls over its own lte link. the hard path has an invisible dividend:
it leaves room for the next cool thing.

the embedded-engineer bit is this: compiling a kernel module for a
linux kernel whose source was never published by the manufacturer is
exactly the kind of work that used to be a job. you'd buy a pricey
board, sign an nda, get a yocto bsp tarball from an fae, and spend a
week in a vendor jira. in 2026 you buy the hardware for five dollars
at a yard sale, clone qualcomm's public kernel tree from codelinaro,
apply three twenty-year-old makefile patches, and build the module
on a laptop in an afternoon. the work hasn't disappeared, it just
isn't gated behind a business relationship anymore.

the ai i was pairing with almost quit on me. halfway through, after
the second attempt crashed the kernel, it came back with the
sensible-grown-up version of the plan: "ship the rust userspace, it
saturates the link anyway, the kernel module is diminishing returns."
reasonable-sounding, well-caveated, mostly right on the local
tradeoff. i said no, keep going, the ram gains buy other features.
that one sentence reframed what we were choosing between. it had
priced the hard path as "faster wireguard" and the easy path as
"slower wireguard," which makes them obviously interchangeable.
priced correctly, the hard path was "wireguard plus every future
feature that needs the next fifteen megabytes," and the easy path
was "wireguard and nothing else." worth noting for anyone pairing
with a language model on a hard problem: they are good at the
locally-sensible fallback. you have to be the one who keeps asking
what's in the shadow of the hard thing.

so we kept going. half a day later there was an in-kernel wireguard
module loaded on a hotspot verizon did not intend to ship with
wireguard. it answers `wg show`. it routes packets. it costs fifty
kilobytes.

five-dollar hardware. twenty-dollar market price. a weekend of
climbing. somewhere in there, more value than any of those numbers
suggest.
