/**
 * Single source of truth for the tool catalog: the sidebar (Base.astro), the
 * landing page sections (index.astro), and the mobile nav all render from this
 * list so a new tool only has to be added once.
 *
 * `icon` is the inner markup of a 24x24 lucide-style stroke icon; render it
 * inside an <svg fill="none" stroke="currentColor" stroke-width="2" ...>.
 */
export interface Tool {
  href: string;
  name: string;
  desc: string;
  icon: string;
}

export interface ToolGroup {
  label: string;
  tools: Tool[];
}

export const toolGroups: ToolGroup[] = [
  {
    label: 'Organize',
    tools: [
      {
        href: '/merge-pdf/',
        name: 'Merge PDF',
        desc: 'Combine multiple PDFs into one, in the order you choose.',
        icon: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
      },
      {
        href: '/split-pdf/',
        name: 'Split PDF',
        desc: 'Extract pages or break a PDF into separate files.',
        icon: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
      },
      {
        href: '/extract-pdf-pages/',
        name: 'Extract Pages',
        desc: 'Pull specific pages out of a PDF into a new file.',
        icon: '<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m5 11-3 3 3 3"/><path d="M2 14h8"/>',
      },
      {
        href: '/rotate-pdf/',
        name: 'Rotate PDF',
        desc: 'Fix sideways or upside-down pages. The tool detects the rotation for you.',
        icon: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
      },
      {
        href: '/compress-pdf/',
        name: 'Compress PDF',
        desc: 'Shrink file size with pdfcpu, compiled to WebAssembly and run in your browser.',
        icon: '<path d="m14 10 7-7"/><path d="M20 10h-6V4"/><path d="m3 21 7-7"/><path d="M4 14h6v6"/>',
      },
    ],
  },
  {
    label: 'Convert',
    tools: [
      {
        href: '/jpg-to-pdf/',
        name: 'JPG to PDF',
        desc: 'Turn JPG photos and scans into a single PDF.',
        icon: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
      },
      {
        href: '/png-to-pdf/',
        name: 'PNG to PDF',
        desc: 'Convert PNG images and screenshots into a PDF.',
        icon: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
      },
      {
        href: '/pdf-to-jpg/',
        name: 'PDF to JPG',
        desc: 'Export every PDF page as a JPG image.',
        icon: '<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>',
      },
      {
        href: '/pdf-to-png/',
        name: 'PDF to PNG',
        desc: 'Export PDF pages as crisp PNG images.',
        icon: '<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>',
      },
    ],
  },
  {
    label: 'Edit & annotate',
    tools: [
      {
        href: '/edit-pdf/',
        name: 'Edit PDF',
        desc: 'Retype any text, add new text, rotate, delete, insert and resize pages.',
        icon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
      },
      {
        href: '/watermark-pdf/',
        name: 'Watermark & Stamp',
        desc: 'Add text or image watermarks and stamps, or remove them.',
        icon: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
      },
    ],
  },
  {
    label: 'Security',
    tools: [
      {
        href: '/protect-pdf/',
        name: 'Protect PDF',
        desc: 'Encrypt a PDF with AES-256. The password never leaves your device.',
        icon: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      },
      {
        href: '/unlock-pdf/',
        name: 'Unlock PDF',
        desc: 'Remove a password from a PDF you own, using the password you know.',
        icon: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
      },
      {
        href: '/validate-pdf-signature/',
        name: 'Check Signatures',
        desc: "Validate a PDF's digital signature and inspect the evidence.",
        icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      },
      {
        href: '/pdf-privacy-check/',
        name: 'PDF Privacy Check',
        desc: 'See the metadata, scripts, and hidden revisions a PDF carries before you share it.',
        icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><circle cx="11" cy="15" r="2.5"/><path d="m13 17 2.5 2.5"/>',
      },
    ],
  },
];

export const allTools: Tool[] = toolGroups.flatMap((g) => g.tools);
