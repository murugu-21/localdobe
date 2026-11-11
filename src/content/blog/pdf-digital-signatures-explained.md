---
title: 'PDF digital signatures: how to check if a PDF is signed'
description: 'What a PDF digital signature proves, how integrity validation works, and how to inspect signature evidence without uploading the file.'
pubDate: 2026-07-31
tags: ['signatures', 'privacy']
---

A signature icon in your PDF viewer tells you less than it seems to. Before you rely on a signed contract, a notarized filing, or an invoice you're about to pay, it helps to know what a digital signature guarantees and what it leaves open.

## A digital signature answers two separate questions

"Checking a signature" sounds like one step. It is two checks that people often treat as one.

**Integrity: has the signed content changed since it was signed?** When software signs a PDF, it computes a cryptographic hash of the document's content and embeds it with the signature. Reopening the document and recomputing that hash shows whether a single byte of the signed content has changed since signing. The result is deterministic. Either the hash matches or it doesn't, and you can check it locally without trusting any outside authority.

**Identity trust: was the signing certificate issued to the person or organization it names, by an authority worth trusting?** This check works differently. It validates a chain of certificates back to a root certificate authority your system trusts, the same infrastructure behind HTTPS. A full answer needs a trust store, the list of certificate authorities your operating system or browser has chosen to trust.

The two checks are independent. A signature can be fully intact, with nothing tampered with, while the trust-chain check is inconclusive. "Not fully verified" and "tampered with" are very different findings, and a sloppy tool can report them the same way.

A third detail explains a result that otherwise looks like a bug. A signature covers only the *revision* of the document that existed when it was applied. PDFs support incremental saves, so a filled-in form field, an annotation, or a second party's signature can be appended after the first signature without invalidating it. This is normal, and it is how one party signs a contract and another countersigns it without breaking either signature. It also means "this signature is intact" answers "has anything this signature covers been altered?" It does not answer "is this the final, unmodified version of the file I'm holding?" A good validator tells you which revision each signature covers instead of implying it vouches for every byte in the current file.

## Why in-browser trust-chain checking has a real limit

Web browsers don't expose the operating system's certificate trust store to web pages. That is a sound security decision, since a page with access to your system's trust settings would be a serious attack risk. [localdobe's signature validator](/validate-pdf-signature/) works around this by bundling its own trust anchors. It ships the Adobe Approved Trust List, the same published list Adobe Acrobat uses, and checks against it on your device. The integrity check (the hash) and the identity check (the certificate chain) both run locally.

Revocation is the one check that needs a network call. It asks whether the issuing authority cancelled a certificate *after* issuing it. Because the validator runs offline, it skips that check and says so in the report instead of assuming it passed. If the signer's authority isn't on Adobe's list, as with a company-internal certificate, the report says the signature "couldn't be fully verified." That describes the limit of the check, not a defect in the signature. If a signature has to hold up for a legal purpose, such as a court challenge, have it examined with tooling and processes built for that. For everyday questions (has this document been altered, who signed it, is their authority recognized), localdobe answers on your device.

## How to check a PDF's signature

On the [validate PDF signature tool](/validate-pdf-signature/):

1. Drop your signed PDF into the upload box, or click it to browse your device.
2. Read the verdict: valid, not valid, or found but not fully verifiable. The report also shows who signed, which authority issued their certificate, when it was signed, the certificate's validity window, and whether the document changed since signing.
3. If you need an unsigned copy, use the remove-signature option. It strips the signature object and leaves the page content unchanged.

## Why local checking matters for signed documents specifically

Documents worth signing are usually worth protecting: contracts, notarized filings, signed invoices, legal agreements. Uploading one to a server to check for tampering hands the exact document and its signature to a third party for a yes-or-no answer you can get without that exposure. localdobe validates and removes signatures inside your browser tab, and no server receives, logs, or stores the document.

## The short version

A signature icon means something specific and checkable: whether the signed content has changed since signing. It does not mean the signer's identity has been verified against a trust chain. That is a separate, harder question, and browser sandboxing limits it by design. For the integrity question, which covers most everyday needs, you get a definite answer without uploading the document. For how "is this online tool safe with my file" applies to signed documents, see our post on [whether online PDF tools are safe](/blog/are-online-pdf-tools-safe/).
