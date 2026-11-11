---
title: 'How to password-protect a PDF for free (offline)'
description: 'Encrypt a PDF with AES-256 in your browser, with no upload and no signup. Why local encryption matters when a password is involved.'
pubDate: 2026-08-04
tags: ['encryption', 'how-to', 'privacy']
---

People password-protect a PDF to email a sensitive document, to put a file on a shared drive, or because a client requires encryption on anything with financial details. It is also the operation where an upload-based online tool makes the least sense. You would send both the document and its new password to a stranger's server, which defeats much of the point of encrypting it. Do it in your browser instead, where neither the file nor the password leaves your device.

## How to password-protect a PDF

On the [protect PDF tool](/protect-pdf/):

1. Drop your PDF into the upload box, or click it to browse your device.
2. Enter and confirm a password.
3. Click **Protect PDF** and download the encrypted file.

The tool encrypts the file with AES-256, a well-established symmetric encryption standard of the same class banks and governments use for sensitive data. pdfcpu, an open-source PDF engine compiled to WebAssembly, does the encryption inside your browser. The password you typed and the file you're protecting stay on your device throughout.

## Why local encryption matters here

For most PDF operations, such as merging, splitting, and compressing, the case for local processing is about not exposing a document's contents without need. Password protection raises the stakes. Encryption is the step that makes a file safe to send somewhere less trusted. If you upload the unencrypted file and your chosen password so a server can do the encrypting, you hand a third party both the plaintext document and the secret meant to protect it, before the protection takes effect. Even if the server deletes everything at once and never misuses either, the order of events undermines the reason you wanted encryption.

In your browser, that step doesn't exist. The browser reads the file locally, applies AES-256 encryption with the password you entered, and writes the encrypted result back to your device. No network request carries the document or the password anywhere. You don't have to trust a privacy policy, because no server takes part in the process.

## What AES-256 gives you

AES-256 is the Advanced Encryption Standard with a 256-bit key. It scrambles a document's contents so that recovering the original requires the correct key, which is derived from your password. It is not a proprietary or unusual scheme. Security software uses it widely because cryptographers have analyzed it extensively, and attacks on it succeed through weak passwords or poor key management, not by breaking the algorithm.

That last point has a practical consequence. AES-256 encryption is only as strong as the password behind it. A short, guessable password undermines a strong algorithm as thoroughly as a weak algorithm would. For anything sensitive, use a longer, unique password and write it down somewhere safe. Pair it with a tool that never sees the file or the password, a distinction our post on [whether online PDF tools are safe](/blog/are-online-pdf-tools-safe/) covers in more depth.

## There's no password recovery, by design

The password never leaves your device and nobody stores it, including localdobe. So if you lose it, there is no "forgot password" flow. That follows directly from the encryption working as intended. A service that could recover your password would have to know or store it, which would defeat the purpose. Write your password down somewhere durable before you close the tab.

If you already know the password on a protected PDF and want to remove it, for example because you're tired of retyping it, that is a different operation. Our companion post covers [how to remove a password from a PDF you own](/blog/remove-pdf-password/).

## When password protection is (and isn't) enough

A password-protected PDF stops casual access. Someone who finds the file on a shared drive or in an email attachment can't open it without the password. It does not replace control over who receives the file and the password, because anyone with both can open the document however strong the encryption is. Use a strong password and send it through a different channel from the file. Then encryption adds a real layer of protection to a document before it leaves your hands, at no cost.
