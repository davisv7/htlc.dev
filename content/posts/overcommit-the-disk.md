---
title: "overcommit the disk"
date: 2026-12-21
draft: false
---

drives are getting expensive. i went looking for space i had already
paid for and found a lot of it.

my zfs pool was reserving the full size of every vm disk. a 2TB disk
held 2TB from day one, written or not. thin provisioning fixes that.
blocks get claimed when something writes to them and not before.

proxmox has a checkbox for it on zfs storage. it is off by default,
and turning it on only applies to new disks. existing ones need a
nudge.

```
# list every vm disk on the pool
zfs list -H -o name -t volume -r <pool>

# the property to look for
zfs get -r refreservation <pool>
# a size means thick. none means thin.

# update by hand, one disk at a time
# zfs set refreservation=none <pool>/vm-100-disk-0
# zfs set refreservation=none <pool>/vm-101-disk-0
```

instant. no data moves. the vm doesn't notice.

people will tell you the catch is that the pool can run out. it
could always run out. thick provisioning just made me hit the wall
early, on paper, while most of the disk sat empty. the risk was
never new. only the timing changed. so i watch the pool and get
nervous at 80 percent, which i would have been doing anyway.
