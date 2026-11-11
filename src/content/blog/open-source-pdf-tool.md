---
title: 'Open source PDF tool: MIT & Apache 2.0 licensed'
description: 'localdobe is an open source PDF tool: MIT-licensed code, an Apache-2.0 engine (pdfcpu), all running in your browser. This is why we open-sourced it.'
pubDate: 2026-08-19
tags: ['open-source', 'licensing', 'privacy', 'security']
faq:
  - q: 'Is localdobe open source?'
    a: 'Yes. The localdobe codebase is published under the MIT License on GitHub, where anyone can read, audit, and fork it. Its PDF engine, pdfcpu, is open source under the Apache 2.0 License.'
  - q: 'What is the difference between Apache 2.0 and AGPL?'
    a: 'Apache 2.0 is a permissive license. You can embed, modify, and redistribute the software and combine it with almost anything, with no conditions on your own code. AGPL is a strong copyleft license that, among other things, requires you to offer the source to anyone who uses the software over a network. Both are open source. They differ in the obligations they place on you.'
  - q: 'Why does the license of a PDF engine matter?'
    a: 'The engine is the code that processes your file. A permissive license lets the tool built on it be published, shared, and checked in the open. If the engine is permissive and auditable, the tool above it can be too.'
  - q: 'Does localdobe upload my PDF anywhere?'
    a: 'No. Every operation runs inside your browser on your own device. No server receives, logs, or stores your file, and the tools keep working if you go offline after the page loads.'
  - q: 'How can I verify what localdobe does?'
    a: 'The code is public at github.com/murugu-21/localdobe. You can read it, audit it, or have someone you trust review it. That verification is the point of open source.'
---

localdobe is **open source**. The licenses it uses decide whether you have to trust a free PDF tool or can check it yourself, so this post explains them in plain terms.

## The engine: Apache 2.0 (permissive)

localdobe runs on [pdfcpu](https://github.com/pdfcpu/pdfcpu), a PDF engine written in Go and compiled to WebAssembly. pdfcpu is licensed under **Apache 2.0**. The other two PDF libraries localdobe uses are also open source: pdf-lib under MIT, and Mozilla's pdf.js under Apache 2.0.

Apache 2.0 is a *permissive* license. Anyone can embed, modify, and redistribute the software and combine it with almost anything else, including our own MIT-licensed code.

## Our code: MIT, and fully public

All of **localdobe's own code is published under the MIT License** in a public repository on GitHub. MIT is the simplest open-source license there is. You can read, copy, modify, and use the code, with almost no conditions beyond keeping the copyright notice.

We published it so you can check instead of trusting us. You, or an engineer you trust, can read exactly what the tool does and doesn't do with a file.

## Why permissive and open matters

Not every free tool is built on a permissive, auditable stack, and the license under a PDF tool limits what the tool above it can be:

- A **permissive, open engine** like pdfcpu can be shared and verified freely.
- A **copyleft engine** under a license like AGPL also guarantees source availability, but it adds conditions on how you distribute software built on it.

Knowing which kind of engine a tool uses tells you whether the tool above it can be open too. We chose a stack where our code and the engine are both open, and everything runs in your browser on your device.

## How localdobe processes files

Two facts let you trust localdobe without taking our word for it:

1. **It runs locally.** Compression, splitting, merging, and editing all happen inside your browser on your own device. No server receives, logs, or stores your file. Disconnect from the internet after the page loads, and the tools keep working.
2. **It's verifiable.** The code that does this is public under the MIT License, so anyone can read it.

So when people ask what localdobe does with their files, the answer is short. The files stay on the device they're already on.

## Try it, or audit it

You can [compress a PDF](/compress-pdf/), [split a PDF](/split-pdf/), or [merge PDFs](/merge-pdf/) in your browser. Or read the code at [github.com/murugu-21/localdobe](https://github.com/murugu-21/localdobe). We'd rather you check than take our word for it.
