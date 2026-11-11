---
title: 'How to compress a PDF for email without losing quality'
description: 'Email attachment limit too small? Compress your PDF in your browser with no upload, no quality loss, and no watermark. What the tool removes and why.'
pubDate: 2026-06-23
tags: ['compress', 'how-to', 'privacy']
---

You attach the file, hit send, and get the bounce: attachment too large. Most email providers cap attachments at 20 to 25 MB. A scanned packet, a report with embedded charts, or a form that went through a few rounds of print, scan, and sign can go over that limit. Searching "compress PDF" mostly turns up sites that want you to upload the same document you were trying to send carefully. You can compress it in your browser instead, without the upload and without blurring anything.

## How to compress a PDF

On the [compress PDF tool](/compress-pdf/):

1. Drop your PDF into the upload box, or click it to browse your device.
2. Pick a compression level: Light, Balanced, or Maximum.
3. Click **Compress PDF** and download the smaller file.

The first time you compress, your browser downloads the compression engine (a few megabytes compressed) and caches it. After that, compression starts right away, even offline. For why some PDFs shrink a lot and others barely move, see [PDF compression explained](/blog/pdf-compression-explained/).

## What "no quality loss" means here

The Light, Balanced, and Maximum presets don't recompress your images. Many PDF compressors get their savings by lowering image resolution or applying harsher JPEG compression. That's why files from some tools come back visibly blurrier, and the tools don't always say so.

These presets remove redundancy instead. That means font subsets embedded more than once, unused objects left behind by the program that made the PDF, and content streams that store the same data several times. None of it changes how your pages look. Text, images, and vector graphics come out identical, and only the overhead around them shrinks.

If you want the lossy trade-off because the attachment is a stack of phone scans, pick the **Shrink images** preset. It resamples images drawn above 225 dpi down to 150 dpi and re-encodes photos as JPEG. It leaves text, vector graphics, and black-and-white scans untouched.

How much a file shrinks depends on how much redundancy it started with. A PDF exported once from a well-behaved program may already be lean and barely shrink. A PDF that several programs have edited, merged, and re-saved, each leaving duplicate fonts and dead objects behind, can often shrink by 20 to 70%. If your file barely shrinks, the tool hasn't failed. The file was already efficient.

## The compression engine is pdfcpu, compiled to WebAssembly

The engine is pdfcpu, an open-source PDF processing library written in Go. localdobe compiles it to WebAssembly so it runs inside your browser tab. It's the full library, not a reduced JavaScript rewrite. Browsers can now run compiled code like this at close to native speed. Our post on [how WebAssembly turns your browser into a PDF powerhouse](/blog/webassembly-pdf-tools/) explains how.

Because the engine runs locally, the document never leaves your device to be processed. That matters when the file is sensitive enough that you were careful about emailing it. There's no upload queue, no temp file on a server, and nothing left behind on someone else's infrastructure.

## How to get under the email size limit

If Balanced doesn't get the file under your provider's cap, try these before you fall back to a file-sharing link:

- **Try Maximum compression.** It deduplicates more objects and strips more unused data, and takes slightly longer.
- **Check for scanned pages.** If the PDF is mostly scans saved as high-resolution images, no redundancy-based preset will shrink it much, because the size comes from the image data itself. Try **Shrink images**, or send only the pages that matter. Our guide on [extracting specific pages from a PDF](/blog/extract-pages-from-pdf/) shows how.
- **Merge from clean files.** If you're attaching several documents combined into one PDF, merge them with a clean tool before compressing. That avoids inheriting bloat from whatever produced each original.

## Free compression that reports what it did

A tool that tells you your file barely shrank is more useful than one that always reports a big win, especially when the win came from degrading your images without saying so. The lossless presets give you a guarantee you can rely on. What comes out looks exactly like what went in, with less wasted structure inside the file. And because it all runs on your device, no upload stands between you and the smaller file.
