---
title: 'WebAssembly: how your browser became a PDF powerhouse'
description: 'Compression engines written in Go now run inside your browser tab. What WebAssembly is and why it makes PDF tools private by design.'
pubDate: 2026-07-10
tags: ['webassembly', 'compress', 'privacy']
---

A few years ago, "runs entirely in your browser" for PDF compression meant a slow, limited JavaScript rewrite of a better desktop tool. WebAssembly changed that. It lets compiled software run inside a browser tab at close to native speed, and it is why localdobe's PDF compressor can process your files locally instead of sending them to a server.

## What WebAssembly is

WebAssembly (WASM) is a low-level binary format that browsers execute at near-native speed. It is separate from JavaScript but runs alongside it in the same sandbox. Instead of rewriting existing software in JavaScript, you take mature code written in a language like Go, Rust, or C++, compile it to WebAssembly instead of a native binary, and run the result inside a web page.

That matters for PDF processing because good PDF libraries already exist, refined over years to handle the format's many edge cases. Before WebAssembly, using one of them in a browser meant rewriting it in JavaScript, a large job prone to bugs and missed edge cases, or sending files to a server where the original library could run. WebAssembly adds a third option. Compile the real library once, and every visitor's browser runs it locally.

## How this shows up in localdobe's compress tool

The [compress PDF tool](/compress-pdf/) is built on pdfcpu, a PDF processing library written in Go that also ships as a command-line tool. localdobe compiles pdfcpu to WebAssembly and runs it in a Web Worker, a background thread that keeps the compression from freezing the page. The first time you use the tool, your browser downloads the compiled engine (a few megabytes over the network) and caches it. Later runs start without that download and work without an internet connection.

The default presets shrink a file by finding and removing redundancy, such as duplicate embedded fonts, unused objects, and repeated content streams. They leave your images alone, so the output looks identical to the input. The **Shrink images** preset goes further and downsamples scans and photos to 150 dpi, which trades some image detail for a smaller file. For what gets removed and why some PDFs shrink a lot while others barely change, see our post on [PDF compression explained](/blog/pdf-compression-explained/).

## Why this makes privacy a side effect, not a promise

Because the compression engine runs in your browser, your file has no reason to travel. Reading your PDF, running pdfcpu against it, and writing the smaller output all happen on your device's CPU, in memory your browser controls. No network request carries your file's bytes.

That is a different guarantee from a company promising not to look at your files after you upload them. A promise depends on trusting an organization's policies, practices, and security for as long as it holds your data. A tool with no server-side step needs no such trust, because no policy has anything to apply to. To tell the difference from a site that only claims to be private, see our post on [whether online PDF tools are safe](/blog/are-online-pdf-tools-safe/).

## What WebAssembly makes possible beyond compression

Compression benefits directly from a mature compiled engine, but the idea is broader. Any operation with a well-tested library in a compiled language can now run in a browser instead of on a server. On localdobe, the same pdfcpu engine also handles watermarking, adding and removing passwords, and signature checking. Merge and split use pdf-lib, a JavaScript library. A decade ago, "runs in the browser" meant "limited to what someone could hand-write in JavaScript," and a local suite like this one wasn't practical.

## The upshot

WebAssembly is a specific technology that changes what a browser tab can run. It lets a capable PDF compression engine run on your device, keeps that engine working offline once cached, and means your files don't leave your computer. For how the compression works inside the file format, see our companion post on [what PDF compression does](/blog/pdf-compression-explained/).
