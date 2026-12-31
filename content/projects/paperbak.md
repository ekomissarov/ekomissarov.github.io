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

For [PaperBak 0.1.3](https://github.com/ekomissarov/paperbak/releases/tag/v0.1.3), I tried taking PaperBak itself out of the picture. Could someone write a decoder from the manual and recover the files without seeing my code? I ran [four blind recovery trials](#four-blind-recovery-trials). All four returned the exact original bytes.

[Download PaperBak 0.1.3 for macOS or Ubuntu](#download-paperbak-013)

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

The desktop app supports **English, Russian, German, French, Spanish, Brazilian Portuguese, Italian, Polish, Ukrainian and Simplified Chinese**. On first launch, it checks the system language. You can switch languages below **Help** in the sidebar, and PaperBak remembers your choice.

The short instructions printed on Simple sheets are still in English and Russian. That matters if the person holding the sheet has to read it by hand. I’d include a copy of the [manual recovery instructions](https://github.com/ekomissarov/paperbak/blob/v0.1.3/README.md#read-a-simple-sheet-by-hand) in a language they read comfortably. The language links at the top of the guide lead to all ten editions.

## What if the software disappears?

I can put a sheet in a folder today. I have no idea whether anyone opening that folder in 2126 will have a machine that runs today’s macOS or Ubuntu. Even the link to this project may be dead.

**PaperBak is designed to outlive PaperBak itself.** I’ve published the [source code](https://github.com/ekomissarov/paperbak) under the MIT License and dedicated the [v1 format specification and test vectors](https://github.com/ekomissarov/paperbak/blob/v0.1.3/FORMAT.en.md) to the public domain under CC0. The test vectors give someone writing a decoder a way to check each step against a known answer.

My first check was a [standalone Python decoder](#download-the-independent-python-decoder). It runs without Rust or the PaperBak app. At first it could read the original PDF and both printed headers, yet couldn’t recover the image from the scans. The printed grid drifted just enough between alignment marks for the decoder to sample the wrong cells.

Once the decoder started tracking cell boundaries along the rows and columns, it recovered all 111,175 bytes from pages 1 and 3. That gave me a second way to read the sheets. I still wanted to know what I’d left out of the manual.

## Four blind recovery trials

I started four fresh conversations with Claude. In each one I supplied the first edition of the English recovery manual and page images with neutral filenames. For the encrypted archive, I also supplied the passphrase. I asked Claude to write and run a decoder from scratch. It could use general-purpose libraries. I withheld the PaperBak code, the original files, their expected hashes and the earlier solutions.

I then ran each submitted decoder offline in a sandbox on my Mac, with no access to the project or the originals. Outside the sandbox I compared each recovered filename and every byte with the original.

| Trial | What I handed over | What came back |
|---|---|---|
| A · Missing sheet | The Epson scans of pages 1 and 3 from the compressed archive | The decoder rebuilt page 2 from the recovery sheet, decompressed the file and returned all 111,175 bytes of `julia.png`. |
| B · Simple text | One printed sheet with 1 mm cells, scanned on the Epson | All 64 bytes of `пример.txt`, including the final newline. The Cyrillic filename survived too. |
| C · Encrypted file | A digital image of one compressed, encrypted sheet and its passphrase | All 16,531 bytes of a binary file. When I changed one character in the passphrase, authentication failed and the decoder wrote only a log. |
| D · Dense print | A single Epson scan of the same image as A, printed with five-dot cells and no compression | The decoder corrected 1,079 bytes across the sheet and returned an identical `julia.png`. |

The most useful result came from a failed attempt in D. With the best alignment based on printed markers alone, **523 of 526 blocks were unreadable**. Following the edges of the cells vertically let the decoder recover the file with 2,856 corrections. Following them horizontally as well brought that down to 1,079. The worst block needed seven corrections, within the limit of 16.

The clean digital image in C exposed a different problem. Several brightness thresholds looked equally good by the rule I’d written. Choosing the first left all 365 blocks unreadable. Choosing the middle of the widest stretch of tied values let the decoder read every block without a single correction. That’s exactly the sort of detail I’d hate to leave someone puzzling over in 2126.

These trials used one AI system, three distinct files and one printer/scanner. I could verify the returned code and its output, but I can’t rule out prior exposure to the public project during training. The encrypted page never went through a printer. The [full experiment report](https://github.com/ekomissarov/paperbak/blob/v0.1.3/RECOVERY-EXPERIMENTS.md) includes the file hashes, cross-checks and limitations.

## What changed in PaperBak 0.1.3?

The Rust and Python readers now use the same rule for tied brightness thresholds, search for slightly displaced headers and borrow alignment information from a neighboring strip when its markers are missing. The Python reader also follows the tick marks on both sides of a Simple sheet. Both readers recovered all four test archives, even when I added a damaged scan to the last set.

I put those lessons into the [second edition of the recovery manual](https://github.com/ekomissarov/paperbak/tree/v0.1.3/docs/recovery). It’s available in ten languages as Markdown and PDF/A-2b. I’d print all 14 pages of the [English manual](https://github.com/ekomissarov/paperbak/raw/refs/tags/v0.1.3/docs/recovery/PaperBak-v1.en.pdf) or the edition the next reader knows best, and keep it with the sheets. I’d also save the Python script and its setup instructions with my digital records.

## Which mode would I choose?

**Compact** mode compresses the file with zstd and encrypts it by default. Anyone recovering an encrypted file needs the passphrase as well as a compatible decoder. If I used Compact to store a recovery key, I’d need a separate plan for passing on that passphrase. Keeping its only copy inside the archive it unlocks would be an easy way to lose everything.

For a short note, I wanted a way to read the sheet with a pencil. That became **Simple** mode. It holds 2,016 file bytes per sheet at the default settings and prints the reading instructions alongside the data.

Here’s the first byte of the [Simple example](https://github.com/ekomissarov/paperbak/blob/v0.1.3/demo/simple.pdf). A filled square represents a black cell.

```text
Cell     □   ■   □   ■   □   □   □   □
Value  128  64  32  16   8   4   2   1
```

Add the values under the two black cells. You get 64 + 16 = 80, the ASCII code for **P**. The next group gives **A**. Keep going and the first line reads `PAPERBAK SIMPLE`.

I also scanned that sheet and recovered the original 64-byte text file automatically. The pencil is a fallback. It’s also a reminder that anyone holding a Simple sheet can read it. There’s no encryption in this mode.

{{< anchor "download-paperbak-011" >}}
{{< anchor "download-paperbak-012" >}}

## Download PaperBak 0.1.3

**The archive format is still v1.** You can read existing PaperBak PDFs and printed sheets with 0.1.3. There’s no need to reprint your backups.

Download the installer and its matching checksum from the same row. The [combined checksum file](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/SHA256SUMS) covers all three installers.

| System | Download | Checksum |
|---|---|---|
| macOS 13 or later · Apple Silicon | [DMG](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/PaperBak-0.1.3-macOS-arm64.dmg) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/PaperBak-0.1.3-macOS-arm64.dmg.sha256) |
| Ubuntu 24.04 · Intel or AMD | [DEB for amd64](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/paperbak_0.1.3_amd64.deb) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/paperbak_0.1.3_amd64.deb.sha256) |
| Ubuntu 24.04 · 64-bit ARM | [DEB for arm64](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/paperbak_0.1.3_arm64.deb) | [SHA-256](https://github.com/ekomissarov/paperbak/releases/download/v0.1.3/paperbak_0.1.3_arm64.deb.sha256) |

On **macOS**, [verify the download](https://github.com/ekomissarov/paperbak/blob/v0.1.3/README.md#install-on-macos), open the DMG and drag PaperBak into Applications. The app is signed locally and hasn’t been notarized by Apple, so macOS may block the first launch.

On **Ubuntu**, run `dpkg --print-architecture` to pick the right DEB. Save it alongside its checksum and follow the [Ubuntu installation instructions](https://github.com/ekomissarov/paperbak/blob/v0.1.3/README.md#install-on-ubuntu). The package includes the desktop app, the command-line tool and all ten recovery manuals.

### Download the independent Python decoder

[Download paperbak_restore.py](https://raw.githubusercontent.com/ekomissarov/paperbak/v0.1.3/recovery/paperbak_restore.py) · [Setup and dependencies](https://github.com/ekomissarov/paperbak/blob/v0.1.3/README.md#recover-with-python)

The Python decoder is a separate download. It reads Compact and Simple archives from PNG or TIFF scans and PaperBak PDFs. You’ll need Python 3.10 or later and the packages listed in the setup guide. If your browser displays the source, save it as `paperbak_restore.py`.

## Try losing a page yourself

You can repeat the missing-page experiment without a printer. Download the [three-page PDF](https://github.com/ekomissarov/paperbak/raw/refs/tags/v0.1.3/demo/parity-test.pdf) and the [original image](https://github.com/ekomissarov/paperbak/raw/refs/tags/v0.1.3/demo/julia.png), then open PaperBak.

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

The four trials answered a question about writing software from a specification. My next test is about the person who inherits the folder. I’d hand it to someone who has never used PaperBak, leave the room and see if they can recover the file. Every question they have to ask me is something I forgot to put in the folder.
