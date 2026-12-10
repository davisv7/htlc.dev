---
title: "the hundred and twenty-nine hidden endpoints"
date: 2026-12-09T22:00:00-05:00
draft: false
---

this morning it was wireguard. the rest of the day i replaced the
entire web admin on the puck.

the verizon firmware ships a web app called `goahead`. it serves a
dashboard that lets you change the wifi password and read your signal
bars, and that's about it. it looks like a 2008 dd-wrt clone. the
reasonable assumption is that the box is simple, the firmware is thin,
and the admin is small because the device is small.

that assumption is wrong. the `goahead` binary has one hundred and
sixty-four http endpoints compiled in. the ui uses thirty-five. the
other one hundred and twenty-nine are there, wired up, functional, and
unreachable through anything verizon shipped.

![stock verizon admin login](https://raw.githubusercontent.com/davisv7/orbix/main/docs/screenshots/before-stock-login.png)

a sample of what's hiding in the hundred-and-twenty-nine:

- custom apn profiles. this is the config that tells the modem which
  carrier network to attach to, and in principle it's what makes a
  phone or hotspot carrier-locked. the firmware can list, add, modify,
  and delete apn profiles. the stock ui can only list them.
- wps pin generation. the hardware can mint a new wps pin on request
  for people who want to onboard a device without typing a password.
  the stock ui does not know wps pins exist.
- wifi station mode. the puck is capable of being a wifi client,
  connecting to someone else's network as its wan uplink. "hotspot that
  repeats the hotel wifi" is a real feature. the stock ui does not
  expose it.
- ussd. the thing that lets you dial `*611*2#` and interact with
  verizon's text-mode menu for your account balance. the firmware can
  send, receive, and display ussd. the stock ui has no dial screen.
- factory reset, firmware upgrade, admin username change, sms delete,
  cellular network scan, delivery-report toggle, sip account
  configuration, usb tethering, dmz, port filter. all compiled in. all
  silent in the browser.

the reason to care is the same reason as with wireguard. you bought
the hardware. the silicon is running a general-purpose linux
distribution with a modem hanging off it. the vendor gets to pick
which of the capabilities you see, but the capabilities don't vanish
because they picked no. they just need a different ui.

so i wrote one. a small go server called `orbix-api` listens on port
80 in place of the vendor admin and offers a clean rest interface for
every one of those hidden features plus everything the stock admin
already did. the whole thing
is about three thousand lines, runs in two megabytes of resident
memory, and ships with a preact ui styled to look like a cisco linksys
admin from 2004.

![orbix home page](https://raw.githubusercontent.com/davisv7/orbix/main/docs/screenshots/after-orbix-home.png)

the interesting work was in the middle. the puck's admin doesn't talk
http straight to the modem. `goahead` is a thin shim that translates
each `/action/*` call into a binary ipc message, hands it off over a
unix socket to a bigger daemon called `cpe_daemon`, waits for a
response, and json-encodes the result. the binary protocol is a
qualcomm reference-stack thing, undocumented in public, and the header
for `libqcmap_client.so` (the c++ class that most of the operations go
through) is nda-walled. i checked. six different vendor blob mirrors.
it's not out there.

so you reverse it. the technique turns out to be simple and powerful:
`LD_PRELOAD` a shim library into `goahead` itself. the shim
intercepts every `read`, `write`, `sendto`, and `recvfrom` the process
makes, and when the fd is the one connected to the cpe_daemon socket,
it logs every byte to disk. then you drive each stock-ui action, one
at a time, and you have a complete tape of goahead's side of the
conversation. the structs the wire protocol expects just appear in the
captures, field offsets and all, labeled with the stock endpoint name
you triggered them by. a hundred and twenty-nine endpoints is more
work than one, but not qualitatively different work — the same shim
sees them all.

there's a joke the device plays on you if you look closely. the file
at `/usr/bin/goahead` is not a binary. it's a three-line shell script
that execs `/usr/bin/goahead.real` with `LD_PRELOAD` pointing at the
trace library. the "unprivileged vendor admin" the whole exercise is
built around is, physically, a shell wrapper we installed to spy on
the process. and the clean way to disable goahead entirely, after
porting every endpoint it served, is to replace the wrapper with:

```sh
#!/bin/sh
exit 0
```

one line. when `cpe_daemon` tries to respawn goahead, the new process
exits immediately, and the respawn loop winds down on its own. port 80
comes free, orbix binds to it, and a few megabytes of resident memory
come back. the admin ui the vendor ships, the one thing they built
this entire fence around, goes away without a syscall.

the whole hotspot now runs on software i wrote, on a device verizon
sells, using features verizon buried. five dollars at a yard sale.
fourteen features surfaced.

![orbix wifi settings](https://raw.githubusercontent.com/davisv7/orbix/main/docs/screenshots/after-orbix-wifi.png)
![orbix dns adblock](https://raw.githubusercontent.com/davisv7/orbix/main/docs/screenshots/after-orbix-adblock.png)
![orbix backup/restore](https://raw.githubusercontent.com/davisv7/orbix/main/docs/screenshots/after-orbix-backup.png)

the source is [on github](https://github.com/davisv7/orbix).
