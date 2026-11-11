---
title: 'The two compromises of PDF tools, and how to skip both'
description: 'A free Adobe Acrobat alternative with nothing to install, and an online converter alternative with nothing to upload. How to skip both compromises.'
pubDate: 2026-08-09
tags: ['privacy', 'comparison']
---

Working with PDFs usually means choosing between installing a desktop suite and uploading the file to a free converter site. Each costs you something unrelated to the job. A browser tool that processes the file on your own machine avoids both.

## Compromise one: the desktop suite

Adobe Acrobat is capable software. For everyday tasks like merging two files, compressing an attachment, fixing a typo, or adding a "DRAFT" watermark, the cost of entry is steep. The free Acrobat Reader is a large download that can't do most of those tasks. Merging, editing, compressing, and organizing pages sit in the paid tier, currently a monthly subscription. The install brings gigabytes of disk space, background updater services, upgrade prompts, and bundled extras to untick.

None of that is a scandal. It's a lot of software to accept when the task is "put these two PDFs into one file."

## Compromise two: the upload sites

The other option is the one search results favor: free online converter sites. They need no install and work anywhere, but **your file is uploaded to someone else's server**. For a meme, that doesn't matter. Contracts, bank statements, tax forms, and medical paperwork go to a company you don't know in exchange for a page count.

What happens to the file next depends on a retention policy you probably won't read, on that company's security practices, and on the laws where its servers sit. Add watermarks on output, page caps, and signups demanded once your file is already on their server, and "free" starts to cost something. We've written more about [what happens to uploaded files](/blog/are-online-pdf-tools-safe/) and [the hidden costs of free converters](/blog/hidden-costs-free-pdf-converters/).

## Why the trade-off existed

The choice had a technical reason. PDF processing needed compiled libraries and real compute, and that software had to run on your machine (install the suite) or on a server (upload the file). A browser tab couldn't do the work.

That changed with WebAssembly. Browsers now run compiled code at close to native speed, so a PDF engine that used to need an installer or a server runs inside the page. localdobe uses pdfcpu, a PDF library written in Go and compiled to WebAssembly, alongside pdf.js and pdf-lib. See [how your browser became a PDF powerhouse](/blog/webassembly-pdf-tools/) for how that works. The work happens on your machine, as with the desktop suite. There's nothing to install, as with the web sites. And your file never leaves your device.

## What skipping both compromises looks like

That's how [localdobe's tools](/) are built, and you can check each point yourself:

- **Nothing to install.** [Merge](/merge-pdf/), [split](/split-pdf/), [compress](/compress-pdf/), [edit](/edit-pdf/), [watermark](/watermark-pdf/), [password-protect](/protect-pdf/), [unlock](/unlock-pdf/), and [check signatures](/validate-pdf-signature/) all run in the browser you already have. They work on any operating system, with no admin rights and no updater.
- **Nothing to upload.** Disconnect from the internet after the page loads and every tool keeps working. No upload-based site can pass that test. You can also install the site as an offline app.
- **Nothing taken from your document.** The tools are free, with no watermarks, no page caps, and no account. Your hardware does the work, so there are no server bills to recover from your output.
- **The hard operations too.** Editing deletes the original text instead of covering it. Signature checking verifies certificate chains against Adobe's published trust list (AATL), the same one Acrobat uses, bundled with the site. Password protection uses AES-256, and the password never leaves your machine.

## When you still want the other tools

If you work in PDFs all day, with redaction workflows, prepress, accessibility tagging, or form authoring, a professional desktop suite earns its cost, and Acrobat is a good one. If a document is public and you're on a machine where you trust nothing, an upload site does no harm. Those tools aren't villains. The everyday tasks, a merge, a compress, a quick edit on a document that matters, never needed either compromise. They needed the work to happen on your own machine with no installer.
