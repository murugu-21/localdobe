---
title: 'PDF compression explained: why some PDFs are 10× too big'
description: 'Duplicate fonts, oversized images, and dead objects. Where PDF bloat comes from and what PDF compression does to your file.'
pubDate: 2026-07-14
tags: ['compress', 'webassembly']
---

A three-page PDF that weighs 40 MB is common. A few paragraphs of text and a couple of images don't need that much space, and the cause is almost always how the PDF was produced, not what it shows. Knowing where the bloat comes from also tells you what a compression tool can and can't fix. That matters the moment an email provider bounces an oversized attachment, which our post on [compressing a PDF for email](/blog/compress-pdf-for-email/) covers from the practical side.

## PDFs are a container format, and containers accumulate junk

A PDF isn't a single stream that says what page 1 and page 2 look like. It is a structured container: a catalog of objects that together describe the document. Those objects include fonts, images, content streams that say what to draw and where, and cross-reference tables that point to all of it. The structure is why PDFs render the same everywhere. It also lets a PDF collect overhead that has nothing to do with what a reader sees on the page.

The most common sources of bloat are these:

**Duplicate embedded fonts.** When different programs edit, merge, or re-export a PDF, the same font can end up embedded more than once: once from the original document, once from text pasted in during editing, and once more from a later merge. Each embedded font subset can take tens or hundreds of kilobytes. A document that has changed hands a few times can carry the same font three or four times, and the reader sees none of the copies.

**Unoptimized or oversized images.** A scanned page saved at print resolution, or a photo pasted in at full camera resolution and shrunk on the page, keeps all its original pixels in the file. The page displays only a fraction of them.

**Unused or orphaned objects.** Editing software doesn't always clean up after itself. Deleted content, earlier versions of an image, and objects that only a since-removed page referenced can stay in the file's internal object table. They take up space and appear nowhere in the visible document.

**Repeated content streams.** Content streams are the instructions that say what to draw on a page. A document can end up with duplicate copies instead of one stream referenced in several places, especially when someone assembles it by merging several source files without cleanup.

None of this is visible on the page, which is why a good compressor can often shrink a file a lot without changing how any page looks.

## What compression does about it

A PDF compressor can use two different strategies, with very different consequences:

1. **Recompress images.** Lower the resolution of embedded photos or apply stronger lossy compression to them. This can cut the size a lot, but it costs quality. Text stays sharp, while photos and scanned pages come out softer or blockier than the original.
2. **Remove redundancy.** Deduplicate repeated font embeds, strip unused objects, and merge repeated content streams, without touching the image or text data. localdobe's [compress PDF tool](/compress-pdf/) does this by default, using pdfcpu, an open-source PDF engine compiled to WebAssembly that runs inside your browser.

Redundancy removal can only shrink a file by as much redundancy as the file contains. A cleanly generated PDF with no duplicate fonts and no orphaned objects might not shrink at all, and a good compressor says so instead of pretending it did something. A PDF that has been through several rounds of editing and merging can often shrink by 20 to 70 percent, because that is roughly how much of its size is accumulated overhead rather than content.

## How to compress your own PDF

1. Go to the [compress PDF tool](/compress-pdf/) and drop your file in.
2. Choose a compression level: Light, Balanced, or Maximum.
3. Click **Compress PDF** and download the result.

The compression engine runs in your browser, not on a server, so there is no upload and no queue. The first run downloads the engine, about 20 MB. Your browser caches it, so later runs skip the download and work offline. For how this works, see our post on [WebAssembly and how it powers local PDF tools](/blog/webassembly-pdf-tools/).

## Why the honest answer is sometimes "not much smaller"

A compressor that promises a dramatic reduction on every file usually sacrifices quality to get it. A tool that says when a file is already lean, and shrinks the bloated ones, does the more useful job.

## When lossless isn't enough: the Shrink images preset

Everything above is lossless, and for documents exported from Word or a browser it is usually all you need. Scans and photo-heavy PDFs are different. A phone camera produces a 3000×4000 image that a viewer draws onto an 8×10 inch page, so the image carries 375 dots per inch where 150 looks the same on screen.

The Shrink images preset does in your browser what Ghostscript's `pdfwrite` device does with its `/ebook` settings:

1. It reads each page's drawing instructions to learn how large each image appears on the page, so it decides by effective resolution, not pixel count.
2. It resamples images drawn above 225 dpi down to 150 dpi. It passes anything at or below that through byte for byte, so an already sensible JPEG never loses quality to a second round of compression.
3. It re-encodes resampled photos as JPEG at quality 75, and re-encodes flat graphics with few colours losslessly.
4. It never replaces an image with a larger one, and it never touches black-and-white scans, image masks, transparency masks, or JPEG 2000 and JBIG2 images.

The trade-off is real. The preset discards pixels, and any digital signature on the file stops validating because the image streams change. That's why it is a separate, clearly labelled preset and not the default.
