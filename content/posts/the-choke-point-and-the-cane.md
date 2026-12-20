---
title: "the choke point and the cane"
date: 2026-12-19
draft: false
---

using ai agents to log into apps without leaking the password is hard. but
not impossible. every time the tool said "typed 32 characters." google's
own sign-in screen, rendered inside a webview inside
`com.google.android.gms`, politely accepted the api call and threw the
chars on the floor. every time the field stayed empty, the cursor blinking
at nothing, the keyboard still up.

google does this on purpose. the webview filters `scrcpy` and `adb shell
input text` at the input manager layer. the tool you used says it worked.
nothing happened.

the way through is one api call. `AccessibilityNodeInfo.performAction` with
the `ACTION_SET_TEXT` argument. you hand the system accessibility service a
reference to a node and a string, and the string ends up in the node's text
buffer. no keystrokes. no imes. no filters. worked. that previously ate
four password typings.

the reason google cannot block this is talkback. that is the android screen
reader. when a blind user fills a form, talkback is making the exact same
call. not an analogous call. not a sibling api. the same call, through the
same system service, into the same node. there is no field in the method
signature that says "this is a screen reader" or "this is an ai." the
caller is a caller. the text goes in.

so a company that wants to block ai at the ui layer has two moves. it can
kill the api, which breaks every blind user of every app that uses that
filling pattern, which is most of them. or it can add a discriminator that
doesn't exist today, which sounds fine until you realize it means a
disabled person has to ask the manufacturer for permission to use his own
device.

the choke point and the cane are one piece of metal. you cannot grab the
first without bending the second.
