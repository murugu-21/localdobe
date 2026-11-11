---
title: 'How to remove a password from a PDF you own'
description: 'Stop retyping the password on your own documents: remove PDF password protection locally, using the password you already know.'
pubDate: 2026-08-08
tags: ['encryption', 'how-to', 'privacy']
---

You download a password-protected bank statement every month. You reopen the same insurance form again and again. A family member encrypted a scan before sending it to you. In each case you know the password and you're tired of typing it. Removing the password from a document you have legitimate access to is normal and legal, and it takes a minute.

One limit up front. This tool does not get you into a PDF whose password you don't know. It needs the correct password to work. If that's what you need, this article won't help, and neither will any legitimate tool, because opening someone else's protected file is a different problem from the one this solves.

## How to remove a password from a PDF

On the [unlock PDF tool](/unlock-pdf/):

1. Drop your password-protected PDF into the upload box, or click it to browse your device.
2. Enter the file's current password.
3. Click **Unlock PDF** and download the unprotected file.

Decryption runs inside your browser. The file and the password you type stay on your device, and nothing is uploaded.

## This is not a password cracker

The tool removes an existing password when you supply the correct one. It does not guess, brute-force, or otherwise bypass a password you don't know. That limit is deliberate. A tool that could strip protection without the password would undermine every protected PDF, including your own files on the days you depend on that protection.

If you've lost the password to a file, there is generally no legitimate shortcut back in. The password is what separates "protected" from "not protected." Depending on who protected the file and how, contacting the person who sent or created it may be the only way to get access again.

## Why people unlock their own PDFs

Most people unlock their own PDFs to remove friction, not to get around secrecy. A recurring bank statement, an insurance document, a scanned tax form: any file you open often enough that retyping the password becomes a chore. If the document is yours and you know the password, removing the prompt raises no legal or ethical question. You're changing a convenience setting on a file you already have full access to.

Think briefly about where the unprotected copy will live. If the original was protected because it holds sensitive information that could end up somewhere less controlled (a shared drive, an email thread, a device other people use), removing the password removes that protection along with the friction. For a file that stays on your own device, the trade-off is usually reasonable. For a file you're about to forward or store somewhere shared, ask whether the password was doing useful work.

Keep the original, protected file too, in case you need to share the document with someone who should go through the same password check you did. Unlocking creates a new, separate file and leaves the source document's protection unchanged. Use the unlocked copy yourself, and send the original when the protection should travel with it.

## Why this runs locally instead of on a server

Unlocking a PDF means handling the encrypted document and its password together. That makes it a poor job to hand to an unfamiliar server. A third party that decrypts the file for you briefly holds everything needed to read it, which is exactly what the password is supposed to gate. localdobe runs the decryption in your browser with pdfcpu, a PDF engine written in Go and compiled to WebAssembly, so neither the file nor the password leaves your device. The same holds when you add a password, covered in our companion post on [how to password-protect a PDF](/blog/password-protect-pdf/).

## The short version

If you know the password and want the prompt gone, drop the file into the [unlock PDF tool](/unlock-pdf/), type the password, and download the result. There's no upload, no account, and no wait. It also won't get you into a file you don't already have legitimate access to.
