---
title: 'How to split a PDF offline: no internet, no upload'
description: 'Split or extract PDF pages with no internet connection: localdobe is a web app that runs entirely on your device, so airplane mode is no obstacle.'
pubDate: 2026-08-23
tags: ['split', 'privacy', 'how-to']
faq:
  - q: 'Do I need to install anything to split a PDF offline?'
    a: "No. Open the site once while online and load a PDF, and your browser caches the app and its PDF renderer. If you want an app icon, use your browser's \"Install\" or \"Add to Home Screen\" option."
  - q: 'Which PDF tools work offline?'
    a: 'Split, extract pages, and merge work offline once your browser has cached them. Compression, watermarking, and password tools download a larger engine the first time you use them, and then work offline too.'
  - q: 'Is the offline version different from the online one?'
    a: "No. It's the same tool. localdobe always runs on your device, and working offline proves it."
---

Most "online PDF splitter" sites must upload your file to a server before they do anything, and you notice at the worst moment. On a plane, on a train through a dead zone, behind locked-down Wi-Fi, or on a network where you don't want a contract passing through someone else's servers, an upload-based tool shows a progress bar that never moves.

Splitting a PDF doesn't need a server. Your browser can copy the pages into a new document by itself. This post shows how to split one offline, and why that design is also the most private way to split online.

## Why a web-based PDF splitter can work offline

localdobe is a local-first web app (a PWA). On your first visit, a service worker caches the pages and the processing code. After that, the site opens without a connection. The splitting never needed one, because every page copy happens in your browser tab. There is no upload step for a dead connection to block.

## How to split a PDF without internet

1. While online, open the [split PDF tool](/split-pdf/) and load any PDF once. Your browser caches the app and the PDF renderer it needs for thumbnails. If you want an app icon, use your browser's **Install app** or **Add to Home Screen** option.
2. Later, offline or in airplane mode, open the site again. It loads from the cache.
3. Drop in your PDF, tap the pages you want or type ranges like `1-3, 5, 7-`, and download the result. It works the same as it does online.

[Extracting specific pages](/extract-pdf-pages/) and [merging PDFs](/merge-pdf/) work the same way offline. The heavier tools (compression, watermarking, and adding or removing a password) download pdfcpu, a larger engine [compiled to WebAssembly](/blog/webassembly-pdf-tools/), on first use and work offline after that.

## Airplane mode is the honest test

Any site can *say* it doesn't upload your files. Offline operation is a claim you can check yourself in ten seconds. Turn on airplane mode, split a document, and watch it finish. A tool that needs your file on its servers cannot pass that test, which is why [it's worth asking what happens to files you upload](/blog/are-online-pdf-tools-safe/) to typical converter sites.

If you're turning on airplane mode because the document is sensitive, see the companion post on [splitting confidential PDFs safely](/blog/split-confidential-pdf-safely/).
