---
title: 'How to extract specific pages from a PDF'
description: 'Pull just the pages you need into a new PDF, locally and free, with no upload. Includes page-range syntax tips for fast extraction.'
pubDate: 2026-07-18
tags: ['split', 'how-to', 'privacy']
---

To extract specific pages from a PDF, select them or type a range like `4-9`, and the tool copies them into a new, standalone file while the source document stays untouched. Typical cases are the signature page of a 30-page contract, the appendix of a report, or pages 4 through 9 of a scanned packet. Extraction is the same operation as splitting with a narrower goal. Learn the range syntax and you won't have to click through pages one at a time.

## How to extract pages from a PDF

Using the [split PDF tool](/split-pdf/):

1. Drop your PDF into the upload box, or click it to browse your device.
2. On **Select pages**, click the thumbnails of the pages you want. Or switch to **Type ranges** and enter a range, for example `4-9` for a contiguous block or `1, 3, 5` for scattered pages.
3. Turn on **Merge into a single PDF** so the selected pages come back as one document. The [extract PDF pages tool](/extract-pdf-pages/) has this on by default.
4. Click the extract button and download the new PDF.

All of this happens on your device. There's no separate upload, process, and download wait, because no server is involved.

## Page range syntax

These patterns cover most extraction needs:

| What you want | What to type |
|---|---|
| A contiguous block | `4-9` |
| Scattered individual pages | `1, 3, 5` |
| From a page to the end | `10-` |
| A mix of all of the above | `1-3, 5, 7-` |

The syntax matches what you'd type into a print dialog. If you know how to print pages 4 through 9, you know how to extract them.

## Common page extraction cases

**Pulling out the signed page of a contract.** If you only need to prove a document was signed, for an application, a records request, or your own files, send the signature page instead of the whole contract. You share no more than you need to. Type that page number and extract the one page.

**Splitting an appendix off a report.** Long reports often end with a data appendix that's useful on its own. A range like `40-` (page 40 to the end) pulls the whole appendix into its own file without knowing how many pages the report has.

**Grabbing every other page.** This comes up with double-sided scans that arrived as separate front and back sequences. Listing pages one by one (`1, 3, 5, 7...`) works. For a long alternating sequence, check whether you can reorder the source scan before extracting.

**Removing pages instead of keeping them.** If you want everything except pages 2 and 3, describe what to keep rather than what to remove. Type `1, 4-` to keep page 1 and everything from page 4 on.

## Why extracting pages needs no upload

Extracting pages doesn't require reading or changing what's on them. It's a structural operation on the PDF's object tree: copy the selected pages into a new file and leave the rest behind. Your browser already renders the thumbnails you click with pdf.js, the PDF renderer built into Firefox. pdf-lib then copies the selected pages into a new document in memory, with no network round trip.

Uploading the source document to get one page out of it works against the reason you're extracting. If the document is a signed lease or a medical form, a third-party server would briefly hold everything you meant to keep private. Processing locally means the only pages that exist outside your device are the ones you selected.

## Extraction vs. splitting the whole document

If you want to break the whole document into pieces rather than pull out one section, use the same tool. The **Split all** tab produces a zip file with one PDF per page instead of a single extracted range. Our post on [how to split a PDF into separate pages](/blog/split-pdf-into-separate-pages/) covers that full-document version in more detail, including when it fits better than targeted extraction.

Either way, the mechanics are the same. Your browser reads the file, copies the pages you asked for, and gives you the result, with no upload, no watermark, and no server to wait on.
