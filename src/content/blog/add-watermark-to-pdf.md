---
title: 'How to add a watermark or stamp to a PDF, free and offline'
description: 'Add a text or image watermark or stamp to a PDF, or remove one, without uploading the file. Free, runs in your browser, and adds no branding of its own.'
pubDate: 2026-07-27
tags: ['watermark', 'how-to', 'privacy']
---

To add a watermark or stamp to a PDF, open the [watermark PDF tool](/watermark-pdf/), pick text or an image, set the opacity, and download the result. The file stays in your browser the whole time. The common reasons are a "DRAFT" label on a document under review, a company logo on a report, or "APPROVED" across a signed agreement. Below is the difference between a watermark and a stamp, the steps, and what removal can and can't undo, since "remove watermark" usually ships in the same tool.

## Watermark vs. stamp comes down to opacity

The two words describe the same mark at different strengths:

- A **watermark** is faint and translucent. You notice it, but it doesn't hide the page. Use it for background branding, like a company logo or a "DRAFT" label on a document still in review.
- A **stamp** is bold and fully opaque, meant to be seen on any page. Think "APPROVED", "CONFIDENTIAL", or a review date over a signed contract.

Some tools offer to place the mark "behind the page content" for a classic watermark. That rarely works. Most PDFs, including scans, Word exports, and pages printed from a browser, paint a solid background across the whole page, and anything underneath it is invisible. So this tool always draws the mark over the page and uses **opacity** to control how subtle it looks. Low opacity gives a faded watermark on any document. Full opacity gives a stamp.

Take an invoice with a dense table of line items that needs a "PAID" mark before it's archived. At low opacity the mark is readable and the numbers underneath still show through. At high opacity it becomes a stamp you can read no matter how busy the page is. If the mark has to hold up on a dense, image-heavy, or table-filled page, turn the opacity up.

## How to add a watermark or stamp

On the [watermark PDF tool](/watermark-pdf/):

1. Drop your PDF into the upload box, or click it to browse your device.
2. Choose **Add text** or **Add image**, then type the text or pick the image to put on the pages.
3. Adjust opacity, rotation, and size. Use low opacity for a subtle watermark and high opacity for a bold stamp.
4. Click the action button and download the result.

Text watermarks use a built-in font that covers letters, numbers, and Western European accents. If your text uses another script (Chinese, Arabic, Hindi, and so on) or symbols like emoji, the tool tells you instead of producing a blank watermark. Add that text as an image, which works for any script.

The whole job runs inside your browser tab. The PDF is never uploaded to have text or an image drawn on it.

## When removing a watermark works

The same tool has a **Remove watermarks** option. "Remove watermark" tools have a habit of overpromising, so here is its exact scope. Removal works on watermarks and stamps stored as separate PDF objects layered onto the page, which is how tools that follow the PDF specification add them, this one included. Because the watermark was never merged into the page, deleting that object restores the original content underneath.

Removal can't strip a watermark that was flattened into the page content or baked into a scanned image. A watermark burned in during a print-and-rescan, or a photo where the watermark and the picture are now the same pixels, can't be separated without damaging the content too. A tool that claims otherwise is either using a narrower definition of "watermark" than you'd expect or overstating what it does. We'd rather state the limit up front than have you discover it on a document you cared about.

## A watermark tool that adds no watermark of its own

Many "free" watermark tools add their own branding to your file as the price of the free tier. That's an odd thing for a watermarking tool to do to your document without asking. This tool runs on your device, not a server, so each use costs us nothing to process and there's nothing to recoup by marking your file. The output contains the watermark or stamp you configured and nothing else.

That upsell pattern shows up across free PDF editors, not only watermark tools. Our post on [why free PDF editors add watermarks](/blog/free-pdf-editors-watermarks/) explains where it comes from.

## Why local processing matters for watermarking

Documents that get watermarked or stamped are often sensitive already: contracts mid-review, confidential drafts, approved reports that aren't public yet. Uploading a file to a stranger's server so it can be marked "CONFIDENTIAL" makes the upload the least confidential step in the process. Here the file never leaves your device to be marked, checked, or cleaned. The same in-browser engine adds and removes watermarks, and neither direction sends the file over the network.
