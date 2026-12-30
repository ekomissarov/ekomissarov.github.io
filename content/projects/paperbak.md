+++
title = 'PaperBak and the Hundred-Year Backup'
date = 2026-12-26T00:00:00+01:00
draft = false
description = 'PaperBak for macOS and Ubuntu: print small files on paper and recover them from scans, with error correction, recovery sheets, and ready-to-install packages.'
tags = ['Rust', 'Archiving', 'Error Correction']
showToc = true
+++

Imagine someone opening a folder of family papers in 2126. There’s a photograph, a handwritten list of names, and a sheet of A4 covered in tiny black squares. The caption says the sheet contains the original image file.

What would it take for that person to get the file back?

That question is why I built [PaperBak](https://github.com/ekomissarov/paperbak). I’m interested in the few small files that would be very hard to replace. A calibration file for an instrument that will outlive its manufacturer. A recovery key for an encrypted archive. A record whose exact contents matter, down to the last byte.

A recovery key is the case I keep coming back to. A family might carefully copy terabytes of photos from one drive to the next for decades and still lose access to everything because a few dozen bytes went missing.

I wanted an extra copy of those bytes that could sit in a folder, disconnected from any account, without anyone remembering to plug it in. PaperBak is the result. It’s an open-source desktop app and command-line tool written in Rust for macOS and Ubuntu. It turns a file into a printable grid of black and white cells and reconstructs the file from scans.

I’ve released [PaperBak 0.1.2](https://github.com/ekomissarov/paperbak/releases/tag/v0.1.2) with a desktop interface in ten languages and [installers for macOS and Ubuntu](#download-paperbak-012). The person who opens that folder may use a different computer and speak a different language from the person who printed the sheets.

## Can a sheet of office paper last a hundred years?

Some paper can last much longer. The [Library of Congress describes permanent paper](https://loc.gov/preservation/resources/rt/perm/pp_x4.html) as paper designed to remain usable for several centuries under normal conditions. You can buy paper suitable for everyday office printing that meets a permanence standard. I’d look for that designation on the ream. The fact that a sheet is white, dry and fresh out of a printer tells me very little about how it will age.

Then there’s the ink. A sheet can stay strong enough to handle long after the marks on it have faded. The Library’s [guidance on printing and preservation](https://www.loc.gov/preservation/about/faqs/paper.html) recommends pairing pigment-based inkjet inks with a suitable paper specified by the manufacturer for better image stability.

For PaperBak, even a legible page could be a failed backup. I might still be able to read the heading while a scanner struggles to tell two neighboring cells apart. That makes the smallest marks on the page the ones I care about most.

**A century is the design question.** My experiments so far cover freshly printed sheets. I can measure how much damage the decoder can handle today. I can’t turn that measurement into a lifespan for a particular print.

## How much room should I leave for errors?

At 600 dpi, making each cell just one printer dot wider can change how many pages come out of the printer. Here’s what I measured on full-page calibration scans from my Epson L3210, alongside the capacity of each setting in **Compact** mode with **Medium** error correction.

| Cell width | Archive capacity per A4 data sheet | Most incorrect bytes in any 255-byte block |
|---|---:|---:|
| 4 dots | 183,306 bytes | 26 |
| 5 dots | 117,298 bytes | 7 |
| 6 dots | 81,395 bytes | 2 |

The last column decided the default. Medium error correction can repair up to 16 incorrect bytes in each 255-byte block. At four dots, the worst block exceeded that budget. At five, the worst block still had room for nine more errors.

Six dots gave the cleanest scan, but the sample image crossed a threshold. At five dots it fit on one sheet. At six it needed two data sheets, which triggered an automatic recovery sheet. One extra dot turned a one-page print job into three pages.

These numbers came from one printer and scanner, and the first calibration run came out at about 92% scale. PaperBak includes a calibration tool so you can measure your own setup. I’d start at 100% scale. The app shows the estimated page count as you change settings, before you spend any ink.

## The page I never printed

I tried the three-sheet version with an image called `julia.png`. I printed only pages 1 and 3, scanned them on the Epson at 600 dpi in grayscale, and ran the decoder on the two scans.

```text
page 1/3, corrected 28 bytes, page hash OK
page 3/3, corrected 31 bytes, page hash OK
Recovered data page 2 from parity
File restored
```

I compared the recovered file with the original. All 111,175 bytes matched.

The first two lines of the recovery log describe damage **within** each sheet. Reed–Solomon error correction repaired 28 bytes on one page and 31 on the other. Both totals are higher than 16, which sounds odd until you remember that each page contains many independently protected blocks. The errors were spread across them.

The third line describes a different problem. A whole sheet was missing.

Page 3 held recovery data calculated from both data pages. With page 1 and that recovery data, PaperBak could reconstruct page 2. Any two readable sheets from this set would have worked. You can add more recovery sheets if you expect to lose more pages.

There’s a practical consequence for storage. If you keep all three sheets in the same binder, a torn page is manageable. A flooded binder is another matter. I’d keep an independent digital backup too.

## Could I recover it on a different computer?

I took the Epson scans to Ubuntu. Both the AMD64 and ARM64 builds recovered the original files. Then I tried the trip in reverse. I created a three-page archive on each Ubuntu build and gave my Mac just pages 1 and 3 of each one. Both times I got `julia.png` back.

That’s a small test I can run today for a problem I expect to get harder with time. If I replace my computer in ten years, I want to be able to take the same sheets out of the folder and try them on its replacement.

## What language will the next reader speak?

Suppose I print the photograph on a Mac with PaperBak set to English. Years later, someone opens the folder in São Paulo. They can scan the sheets, open PaperBak on Ubuntu in Brazilian Portuguese and recover the same image. They don’t need to know which language I chose when I printed it.

The desktop app now supports **English, Russian, German, French, Spanish, Brazilian Portuguese, Italian, Polish, Ukrainian and Simplified Chinese**. On first launch, it checks the system language. You can switch languages below **Help** in the sidebar, and PaperBak remembers your choice.

The short instructions printed on Simple sheets are still in English and Russian. That matters if the person holding the sheet has to read it by hand. I’d include a copy of the [manual recovery instructions](https://github.com/ekomissarov/paperbak/blob/v0.1.2/README.md#read-a-simple-sheet-by-hand) in a language they read comfortably. The language links at the top of the guide lead to all ten editions.

## What if the software disappears?

I can put a sheet in a folder today. I have no idea whether anyone opening that folder in 2126 will have a machine that runs today’s macOS or Ubuntu. Even the link to this project may be dead.

That’s why the [PaperBak source code](https://github.com/ekomissarov/paperbak) is available under the MIT License and the [v1 format specification](https://github.com/ekomissarov/paperbak/blob/v0.1.2/FORMAT.en.md) and test vectors are available under CC0. The specification is now available in all ten languages. The eight new translations are machine-assisted, so I’d check any ambiguous technical detail against the English original.

For a long-lived archive, I’d keep a printed copy of the specification with the sheets. The test vectors give someone writing a new decoder a way to check their work.

I wanted to know whether a second decoder could read the very same sheets. So I went back to the two Epson scans, this time with an independent Python implementation of the v1 format. It runs without Rust or the PaperBak app.

The first attempt was humbling. Python could read the original PDF and both printed headers, but it couldn’t recover the photograph from the scans. The printed grid drifted just enough between alignment marks for the decoder to sample the wrong cells. Once it started tracking cell boundaries along the rows and columns, I tried again.

**The Python decoder recovered all 111,175 bytes of `julia.png` from pages 1 and 3.** It corrected 44 bytes on the first sheet and 36 on the third. The Rust decoder had corrected 28 and 31. Two ways of reading the same ink produced a file identical to the original, byte for byte.

That experiment changed what I’d keep alongside a long-term backup. The decoder fits in one Python file, so I’d save a copy of the script and its setup instructions with my digital records. Even if the libraries change, someone working from the printed specification will have a second implementation to consult.

**Compact** mode compresses the file with zstd and encrypts it by default. Anyone recovering an encrypted file needs the passphrase as well as a compatible decoder. If I used Compact to store a recovery key, I’d need a separate plan for passing on that passphrase. Keeping its only copy inside the archive it unlocks would be an easy way to lose everything.

For a short note, I wanted a way to read the sheet with a pencil. That became **Simple** mode. It holds 2,016 file bytes per sheet at the default settings and prints the reading instructions alongside the data.

Here’s the first byte of the [Simple example](https://github.com/ekomissarov/paperbak/blob/v0.1.2/demo/simple.pdf). A filled square represents a black cell.

```text
Cell     □   ■   □   ■   □   □   □   □
Value  128  64  32  16   8   4   2   1
```

Add the values under the two black cells. You get 64 + 16 = 80, the ASCII code for **P**. The next group gives **A**. Keep going and the first line reads `PAPERBAK SIMPLE`.

I also scanned that sheet and recovered the original 64-byte text file automatically. The pencil is a fallback. It’s also a reminder that anyone holding a Simple sheet can read it. There’s no encryption in this mode.

{{< anchor "download-paperbak-011" >}}

## Download PaperBak 0.1.2

**The archive format is still v1.** If you printed a backup with 0.1.0 or 0.1.1, you can use the new app to read it. There’s no need to reprint anything.

Download the installer and its matching checksum from the same row. The [combined checksum file](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/SHA256SUMS) covers all three installers.

| System | Download | Checksum |
|---|---|---|
| macOS 13 or later · Apple Silicon | [DMG](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/PaperBak-0.1.2-macOS-arm64.dmg) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/PaperBak-0.1.2-macOS-arm64.dmg.sha256) |
| Ubuntu 24.04 · Intel or AMD | [DEB for amd64](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/paperbak_0.1.2_amd64.deb) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/paperbak_0.1.2_amd64.deb.sha256) |
| Ubuntu 24.04 · 64-bit ARM | [DEB for arm64](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/paperbak_0.1.2_arm64.deb) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.2/paperbak_0.1.2_arm64.deb.sha256) |

On **macOS**, [verify the download](https://github.com/ekomissarov/paperbak/blob/v0.1.2/README.md#install-on-macos), open the DMG and drag PaperBak into Applications. The app is signed locally and hasn’t been notarized by Apple, so macOS may block the first launch.

On **Ubuntu**, run `dpkg --print-architecture` to pick the right DEB. Save it alongside its checksum and follow the [Ubuntu installation instructions](https://github.com/ekomissarov/paperbak/blob/v0.1.2/README.md#install-on-ubuntu). The package includes both the desktop app and the command-line tool.

### Download the independent Python decoder

[Download paperbak_restore.py](https://raw.githubusercontent.com/ekomissarov/paperbak/v0.1.2/recovery/paperbak_restore.py) · [Setup and dependencies](https://github.com/ekomissarov/paperbak/blob/v0.1.2/README.md#recover-with-python)

The Python decoder is a separate download. It reads Compact and Simple archives from PNG or TIFF scans and PaperBak PDFs. You’ll need Python 3.10 or later and the packages listed in the setup guide. If your browser displays the source, save it as `paperbak_restore.py`.

## Try losing a page yourself

You can repeat the missing-page experiment without a printer. Download the [three-page PDF](https://github.com/ekomissarov/paperbak/raw/refs/tags/v0.1.2/demo/parity-test.pdf) and the [original image](https://github.com/ekomissarov/paperbak/raw/refs/tags/v0.1.2/demo/julia.png), then open PaperBak.

1. Choose **Restore**, click **Add PDF or scans**, and select `parity-test.pdf`. This example is unencrypted.
2. Click **×** next to page 2. This removes it from the recovery list and leaves the PDF untouched.
3. Look for `julia.png` and **111,175 bytes** in the preview. Choose **Compare with original…** and select the `julia.png` you downloaded.

That checks the recovery math. To test the paper, print just pages 1 and 3 on A4 at actual size. Scan each full sheet at 600 dpi in grayscale, keeping all four corner marks visible. Start a fresh recovery using only the two scans and run the comparison again.

To repeat the test with Python, save the scans as `p1.png` and `p3.png`. After installing the dependencies, run these commands in the folder containing the script, both scans and the original image.

```sh
python paperbak_restore.py -o recovered p1.png p3.png
cmp julia.png recovered/julia.png
```

On macOS and Ubuntu, `cmp` exits silently when the files match. That’s the result I’d want to see before putting the sheets away.

## What I’d put in the folder

I’d write the cover sheet in the language of the person most likely to open the folder. Here’s what I’d write for the experiment above.

> **Original image file · PaperBak v1 · Compact · Unencrypted**\
> Created in 2026. The file is called `julia.png` and contains 111,175 bytes.\
> There are three sheets. Any two readable sheets will do.\
> Scan the entire page in grayscale at 600 dpi. Keep all four corner marks.\
> The format description follows the data sheets.

For a real archive, I’d add why the file matters and what to do with it once it’s recovered. A key needs a reference to the archive it opens. A calibration file needs the instrument model and instructions for loading it. For sensitive material, I’d limit who can access the folder and keep any passphrase separately.

I’d verify the physical copy against the original before filing it, then follow the [Library of Congress storage guidance](https://ask.loc.gov/preservation/faq/445765). I’d use an acid-free, lignin-free folder in a cool, dark place with stable humidity, away from pipes, attics and damp basements. I’d keep another copy elsewhere and periodically repeat the scan while I still had a good original to print from.

There’s one last test I’d like to run. I’d hand the folder to someone who has never used PaperBak, leave the room, and see if they can recover the file. Every question they have to ask me is something I forgot to put in the folder.
