---
title: "Performance"
description: "What a Windows machine and a machine for an AI agent cost your Mac, and how fast they run, measured on one Mac."
---

What a Windows machine and a machine for an AI agent cost your Mac, and how fast they run, measured on one Mac.

## The Mac and the build

Every number on this page comes from one Mac mini with an M4 Pro, 12 CPU cores, and 24 GiB of memory. It ran macOS 27.0.1 (26A434) and OSMates 0.7.0, built from commit `ec5257ada`.

The Mac ran other work during the runs. Each table gives the Mac's 1-minute load average while its samples were taken. Each number is the median, with the lowest and highest sample as its range.

## Windows 11

The machine runs Windows 11 Pro 26H2 (26300.9457) on the OSMates engine, with 4 CPUs, 8 GiB of memory, a 64 GiB disk, and 3D acceleration on. Each sample ran in a clone of it.

| Measure | Median | Range | Samples | Load average |
|---|---|---|---|---|
| Start to guest agent | 16.0 s | 14.5 to 36.1 s | 5 | 23 to 39 |
| Start to desktop, signed in | 18.1 s | 16.4 to 38.1 s | 5 | 22 to 39 |
| Mac memory while idle | 8.83 GiB | 8.83 to 9.02 GiB | 10 | 19 to 26 |
| Mac CPU while idle | 15% of a core | 9% to 122% | 10 | 19 to 26 |
| Clone to first command | 8.7 s | 8.4 to 10.5 s | 5 | 21 to 22 |

The slowest sample of each start row is the clone's first start. Windows doesn't sign in by itself after its first start, so `osmates vm sign-in` typed the password from the Keychain. The idle samples begin 5 minutes after the start, with nothing open, 15 seconds apart. The idle memory is more than the guest's 8 GiB because it includes OSMates' own processes. The CPU peaks come from Windows' own background work.

Windows Setup left the machine at 13.6 GB on your Mac's disk, in a creation by OSMates 0.2.0. Its first start with OSMates 0.7.0 installed newer drivers, after which it took 18.1 GB.

## Windows CPU and disk

| Measure | Median | Range | Samples | Load average |
|---|---|---|---|---|
| 7-Zip, 1 thread, in Windows | 8,614 MIPS | 8,140 to 8,996 MIPS | 5 | 16 to 22 |
| 7-Zip, 1 thread, on the Mac | 10,303 MIPS | 10,169 to 10,568 MIPS | 5 | 13 to 18 |
| 7-Zip, 4 threads, in Windows | 41,328 MIPS | 35,321 to 41,902 MIPS | 5 | 16 to 22 |
| 7-Zip, 4 threads, on the Mac | 47,156 MIPS | 47,015 to 47,365 MIPS | 5 | 12 to 17 |
| Disk, sequential read | 7,333 MB/s | 7,235 to 7,382 MB/s | 5 | 21 to 22 |
| Disk, sequential write | 557 MB/s | 440 to 811 MB/s | 5 | 19 to 21 |
| Disk, random read | 83,000 IOPS | 81,861 to 83,323 IOPS | 5 | 20 to 22 |
| Disk, random write | 14,009 IOPS | 11,692 to 21,554 IOPS | 5 | 20 to 22 |

The CPU rows are the total rating of 7-Zip 26.06's built-in benchmark, `7z b`. Windows ran 7-Zip's Arm64 build, and the Mac ran its macOS build before the machine started. Windows rated 84% of the Mac with 1 thread, and 88% with 4.

The disk rows come from fio 3.43 on a 4 GiB file with direct I/O, for 10 seconds a sample. The sequential jobs use 1 MiB blocks at queue depth 8. The random jobs use 4 KiB blocks in 4 jobs at queue depth 8. fio runs under Windows' x64 emulation.

## A machine for an AI agent

Debian 13 for Agents is the template that `osmates vm clone <name>` and `osmates run` take when they name no machine. It has 2 CPUs, 1 GiB of memory, an 8 GiB disk, and no display, on Apple Virtualization.

| Measure | Median | Range | Samples | Load average |
|---|---|---|---|---|
| Clone to first command | 3.8 s | 3.7 to 3.8 s | 5 | 19 |
| Start to guest agent | 3.7 s | 3.6 to 4.4 s | 5 | 19 to 20 |
| Mac memory while idle | 0.57 GiB | 0.57 to 0.57 GiB | 10 | 14 to 18 |
| Mac CPU while idle | 2.3% of a core | 2.1% to 2.5% | 10 | 14 to 18 |

Clone to first command runs `osmates vm clone`, `osmates vm start`, and `osmates vm exec` of `/bin/echo`, and stops at the program's output. Each sample is a new clone, deleted afterwards. The Windows row is the same with `cmd.exe`.

The first clone that names no machine makes the template. That clone downloaded 287 MiB and took 83 s in all. The template takes 0.93 GB on your Mac's disk.

## What the numbers count

- Mac memory is the physical footprint of the machine's processes, which Activity Monitor shows as Memory. The guest's memory is part of it.
- Mac CPU is the CPU time those processes took, where 100% is one core.
- The processes are OSMates' worker and its helpers, and Apple's Virtualization process for a machine on Apple Virtualization.

## Run the measurements yourself

The script that took these numbers is in the app's repository. It writes each sample with its command, its time, and the load average. [Benchmarks](https://github.com/osmates/osmates/blob/main/docs/development/guest-tests.md#benchmarks) says how to run it on your Mac.
