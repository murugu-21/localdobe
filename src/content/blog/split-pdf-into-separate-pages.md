---
title: 'Split PDF into separate pages: free, no upload'
description: 'Split a PDF into separate pages or extract a range of pages for free, with no upload, no watermark, and no signup. It all runs in your browser.'
pubDate: 2026-06-19
tags: ['split', 'how-to', 'privacy']
faq:
  - q: 'How do I split a PDF into separate pages?'
    a: 'Open the split PDF tool and drop your PDF into the box, or click to browse. Tap the page thumbnails you want, or type a range like 1-3, 5, 7-. Click the button below your selection and the pages download to your device. Nothing is uploaded.'
  - q: 'Can I split a PDF without uploading it?'
    a: 'Yes. The split runs in your browser, so your file never leaves your device and no server receives, logs, or stores it.'
  - q: 'Is splitting a PDF free and watermark-free?'
    a: 'Yes. There is no watermark, no page limit, and no signup. Your own device does the work, so there is no per-page server cost to pass on.'
  - q: 'What page ranges can I extract?'
    a: 'Any pages you want, using the same syntax as a print dialog: 1-3 for a range, 5, 9, 14 for separate pages, 7- for page 7 through the end, and combinations like 1-3, 5, 7-. You can also split every page into its own PDF.'
---

A 40-page scanned contract lands in your inbox and you need page 12 for your accountant. A school sends home one PDF packet and you need to print the permission slip on page 7. Splitting a PDF, whether you pull out one page, a range, or every page as its own file, should take seconds. Most "free" splitter sites turn it into an upload, a wait, and often a paywall once you pass a few pages.

None of that is technically necessary. Your browser already reads the PDF's page structure to render the preview you're looking at. This post shows how to split a PDF into separate pages without uploading it, plus page-range syntax that speeds up the job.

> **Try it:** [use the split PDF tool](/split-pdf/) to split a PDF into separate pages for free, with no upload and no watermark.

## How to split a PDF

On the [split PDF tool](/split-pdf/):

1. Drop your PDF into the upload box, or click it to browse your device.
2. Click the thumbnails of the pages you want on the **Select pages** tab, or type a range on the **Type ranges** tab. For example, `1-3, 5, 7-` selects pages 1 through 3, page 5, and page 7 through the end.
3. Click the button below your selection, such as **Extract 3 pages into 1 PDF**, and the result downloads to your device.

To get every page as its own file, open the **Split all** tab. You get a zip with one PDF per page, built in the same local step.

## Page-range syntax that saves time

Typing single page numbers works for a short selection. Ranges are faster once a document gets long:

- `1-3` selects pages one through three.
- `5, 9, 14` selects three separate pages.
- `7-` selects page seven through the last page, so you don't need the page count.
- `1-3, 5, 7-` combines all three in one split.

This is the range syntax of a print dialog. If you can tell a printer which pages you want, you can type them here.

## What happens to your pages when you split locally

The split tool renders thumbnails with pdf.js, the PDF renderer built into Firefox, and copies the pages you select into a new, independent PDF with pdf-lib. Neither step needs a server. Your browser already parses the whole document to draw the thumbnails, so extracting a subset of pages works on data your machine already holds in memory.

That matters more than it might seem. When you upload a 40-page document to split out one page, most online tools receive and briefly store the entire file, including the 39 pages you never meant to share. If the document is a signed lease, a medical intake form, or a set of tax records, those 39 pages are exposed for no reason. When you split locally, only the page you selected ends up in a new file, and nothing leaves your device.

The output is also lossless. Splitting doesn't re-render or recompress anything. It copies the underlying page objects (text, images, vector graphics, fonts) as they are, so extracted pages look identical to the source.

## When you want extraction, not splitting

People use "split" and "extract" interchangeably, but the words differ in a useful way. Splitting usually means breaking a whole document apart, often into one file per page. Extraction means pulling out a subset and leaving the rest behind. Both use the same range syntax and the same tool here. Only the output option changes. For more range examples, such as every other page or the last three pages of a long report, see our companion post on [how to extract specific pages from a PDF](/blog/extract-pages-from-pdf/).

## Why "free" splitters often aren't free

Many splitter sites are free for one small file, then add friction as you need more: a five-page limit, a required account, or a fee once your document crosses some size. They do this because they pay for server compute and storage on every file you send, so their cost grows with your usage. A browser-based splitter costs almost nothing per page because your device does the work. That is why this tool has no limit or signup wall.

## The bigger picture

Splitting is a small task, but it follows a broader pattern. Most PDF operations people reach for, including merging, compressing, watermarking, and signing, run on well-tested libraries inside a browser tab, with no server involved. You shouldn't have to hand over a whole document to get a few pages out of it.
