/**
 * Authoritative content source for Free CV Builder & CV Maker Online.
 * Helpful, AdSense-ready, mobile-aware, and GEO/AEO accurate with zero exaggerated claims.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export const HERO = {
  h1: 'Free CV Builder & CV Maker Online',
  tagline:
    'Create CV for free in minutes with 20 ready-made templates, dynamic profession starters, and a mobile-first live CV studio.',
  subtitle:
    'Automatic browser draft saving, zero watermarks, zero signup walls, and instant A4, Letter, or Legal PDF download.',
  trustSignals: [
    '20 templates & 21 professions',
    'Auto-saves draft in browser',
    'A4, Letter & Legal PDF export',
  ],
} as const;

export const SECTIONS = [
  {
    heading: 'What this Free CV Builder and Resume Maker does',
    paragraphs: [
      'AHADEX Free CV Builder lets you design and download a polished curriculum vitae or resume directly inside your mobile or desktop browser. Instead of facing blank text boxes, you start inside a 20-template gallery where every design renders a complete Electrician demo CV with name, photo, contact details, summary, work experience, education, skills, and hobbies.',
      'Click any template card to inspect the enlarged sheet, tap Use This Template, and pick your own target profession from the Profession selector—such as Painter, Labour, Electrician, Plumber, Driver, or Software Engineer—to swap all demo data dynamically in real time before customizing your final CV.',
    ],
    list: [
      '20 curated CV templates across ATS, sidebar, timeline, boxed card, Swiss grid, and serif layouts',
      '21 profession starters (Labour, Electrician, Painter, Plumber, Welder, Carpenter, Driver, Security Guard, Cleaner, Technician, Mechanic, Photographer, Chef, Nurse, Teacher, Accountant, Sales Manager, Software Engineer, Designer, Project Manager, General Worker) plus Custom Blank',
      'Four-stage flow: 20-card gallery, enlarged template & profession selector, top-preview live editor, and clean export page',
      'Dedicated Name, Portrait Photo, Summary, Work Experience, Education, Skills, Languages, Certifications, and Hobby fields',
      'Automatic browser localStorage draft persistence across reloads with zero cloud account needed',
      'Real client-side PDF download in A4, Letter, and Legal sizes via pdf-lib, plus browser Print-to-PDF for selectable Unicode output in English, Bengali, and Arabic',
    ],
  },
  {
    heading: 'Mobile-first four-stage flow with top live preview',
    paragraphs: [
      'Most job applicants build or revise CVs directly from a smartphone. After choosing a design and profession in Stages 1 and 2, the Live Editor places your formatted resume sheet cleanly at the top of the screen while large touch-friendly controls for Name, Photo, Summary, Experience, Education, Skills, and Hobby sit directly below.',
      'When finished editing, clicking Explore CV opens a distraction-free final review screen showing only your completed document alongside paper size buttons (A4, Letter, Legal) and a direct Download PDF action. You see exactly how margins and line breaks appear before saving your file.',
    ],
  },
  {
    heading: 'Dynamic starter CVs tailored for trades, service, and corporate roles',
    paragraphs: [
      'Starting from relevant domain wording saves time and improves structure. When you switch the Profession dropdown between Electrician, Painter, Plumber, Driver, Mechanic, Carpenter, or Labour, the Resume Maker updates your starter headline, summary, job history highlights, training certificates, trade skills, and hobbies immediately.',
      'Applicants across healthcare, education, hospitality, and technology—including Registered Nurses, Chefs, Photographers, Teachers, Accountants, Sales Managers, Designers, Project Managers, and Software Engineers—likewise receive crisp, industry-appropriate career sections ready for fast customization.',
    ],
  },
  {
    heading: 'Choosing ATS-friendly layouts vs visual sidebar resumes',
    paragraphs: [
      'Automated Applicant Tracking Systems (ATS) parse single-column linear resumes with high reliability. When applying through large corporate portals, government job boards, or staffing agencies, classic layouts such as Manhattan ATS, Diplomat Clean, or Oxford Scholar keep every heading, date, and credential cleanly structured.',
      'When emailing your CV directly to hiring managers, workshop supervisors, or creative studios, sidebar and banner templates like Obsidian Rail, Fjord Slate, Cobalt Banner, or Zurich Timeline group contact details, skills, and hobbies neatly alongside your career chronology.',
    ],
  },
  {
    heading: 'Automatic browser draft saving and strict local privacy',
    paragraphs: [
      'Refreshing a mobile browser tab or losing cellular signal should never wipe out typed career details. This CV Maker automatically saves your selected template, profession, paper size preference, text sections, hobbies, and uploaded portrait photo inside your local browser storage after every edit.',
      'All live preview rendering, canvas image resizing, and vector pdf-lib synthesis execute exclusively inside your device memory. Personal contact info, employment records, and portrait images never touch any external upload server, and you can reset local storage anytime using Reset Draft.',
    ],
  },
  {
    heading: 'Paper size support (A4, Letter, Legal) and practical limits',
    paragraphs: [
      'Different countries require different paper standards: A4 (210 by 297 mm) is standard across the UK, Europe, Asia, and Australia, while Letter (8.5 by 11 inches) and Legal (8.5 by 14 inches) are widely expected across North America. Selecting a paper size on the Explore CV screen adjusts both the live sheet geometry and the exported PDF dimensions.',
      'Because drafts stay inside browser localStorage without user accounts, saved data remains local to your current phone or computer rather than syncing across devices. If you also need to attach scanned trade licenses or trim attachment size, combine this builder with Merge PDF or PDF Compressor.',
    ],
  },
  {
    heading: 'Troubleshooting common CV builder issues',
    paragraphs: [
      'Most CV builder questions involve text selectability in non-Latin exports, portrait image validation, or locating previously saved localStorage drafts.',
      'Checking the solutions below resolves export and draft issues cleanly directly inside your browser.',
    ],
    list: [
      'Bengali or Arabic 1-click PDF text cannot be copied or searched: that export encodes high-DPI image pages to preserve ligatures and RTL layout—click Print / Save Searchable PDF for selectable ATS text.',
      'Portrait photo rejected on upload: verify the photo is a genuine JPG, PNG, or WebP file under 10 MB before uploading.',
      'Previous draft did not load automatically: CV Builder opens fresh by default, so check Recent Use — Previous Saved CVs at the top of the template gallery to resume or remove older drafts.',
      'Need to attach certificates or shrink a photo-heavy PDF: combine files with Merge PDF or trim output size with PDF Compressor.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Explore 20 ready-made templates',
    body: 'Start in the 20-template gallery where every design previews a complete Electrician demo CV with photo, experience, skills, and hobbies.',
  },
  {
    step: 2,
    title: 'Select template & profession',
    body: 'Click any card for a large view, tap Use This Template, and pick your Profession (such as Painter, Driver, or Engineer) to swap all demo content.',
  },
  {
    step: 3,
    title: 'Edit below the live top preview',
    body: 'Customize Name, Photo, Summary, Experience, Education, Skills, and Hobby while the top CV sheet updates immediately, then click Explore CV.',
  },
  {
    step: 4,
    title: 'Choose paper size & download PDF',
    body: 'Inspect your distraction-free finished CV, select A4, Letter, or Legal page geometry, and download a PDF or print a selectable vector PDF locally.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Skilled trades, painters & logistics',
    body: 'Showcase electrical licenses, HVLP spray finishing, commercial driving records, or OSHA/CSCS cards inside crisp templates built for quick scanning.',
  },
  {
    title: 'Corporate, tech, finance & design roles',
    body: 'Present measurable project outcomes, engineering stacks, accounting qualifications, and UX portfolios in ATS or timeline layouts.',
  },
  {
    title: 'Mobile applications on smartphones',
    body: 'Edit effortlessly with a sticky top sheet preview, thumb-friendly input panels below, and one-tap A4, Letter, or Legal export.',
  },
  {
    title: 'Students & career switchers',
    body: 'Start from a matched profession sample, customize education, skills, and personal hobbies, and compare 20 clean visual designs.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Output PDF Sizes',
    spec: 'A4 (210x297 mm), Letter (8.5x11 in), Legal (8.5x14 in)',
    behavior:
      'English 1-click PDF uses selectable vector text; Bengali & Arabic use high-DPI raster pages (or Print-to-PDF for selectable text)',
  },
  {
    name: 'Portrait Photo (Optional)',
    spec: 'JPG, PNG, WebP (up to 10 MB)',
    behavior: 'Normalized locally in browser canvas and stored in your local draft',
  },
  {
    name: 'Templates & Professions',
    spec: '20 templates · 21 professions + Blank',
    behavior: 'Dynamic role demo switching, Hobby section, and localStorage auto-save',
  },
] as const;

export const PRIVACY = {
  heading: 'Privacy and local browser storage',
  paragraphs: [
    'All career details, uploaded headshots, hobbies, live sheet previews, localStorage drafts, and exported PDF documents remain strictly on your device. Zero personal contact details or employment records are sent to external servers.',
    'Because AHADEX Tools requires no accounts or server databases, you maintain full custody of your CV draft and can wipe stored browser state anytime with Reset Draft.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Limitations and compatibility notes',
  list: [
    'Auto-saved drafts stay inside localStorage on your current browser and device rather than syncing to cloud storage.',
    'Maximum portrait upload size is 10 MB (JPG, PNG, or WebP) so exported resume PDFs stay lightweight for job portals.',
    'English CVs downloaded via the Download PDF button use selectable vector text (pdf-lib). Bengali and Arabic 1-click PDFs render as high-DPI raster PNG pages embedded inside the PDF to preserve complex ligatures and RTL shaping—so text in those downloaded files is not selectable or searchable. Use Print / Save Searchable PDF when selectable/ATS text is needed in Bengali or Arabic.',
    'Multi-page overflow automatically adds continuation sheets in your chosen A4, Letter, or Legal dimensions when histories run long.',
  ],
} as const;

export const FAQ = [
  {
    question: 'Is this Free CV Builder completely free without hidden paywalls?',
    answer:
      'Yes. All 20 templates, 21 profession starters, hobbies editing, local draft auto-saving, optional portrait photos, and A4, Letter, or Legal PDF downloads are completely free with zero watermarks or signup prompts.',
  },
  {
    question: 'Are my resume details or profile photo uploaded to any server?',
    answer:
      'No. Every live preview update, localStorage draft save, and pdf-lib PDF export runs strictly inside your browser. Your contact info, work history, hobbies, and photo never leave your device.',
  },
  {
    question: 'Why do all 20 gallery templates initially show an Electrician CV?',
    answer:
      'Showing complete Electrician demo data with photo, experience, education, skills, and hobbies lets you judge real layout spacing before choosing. Once you click a template and tap Use This Template, you can switch to any profession.',
  },
  {
    question: 'Which professions can I choose inside the Profession dropdown?',
    answer:
      'You can dynamically load complete demo CVs for Electrician, Painter, Labour, Plumber, Welder, Carpenter, Driver, Security Guard, Cleaner, Technician, Mechanic, Photographer, Chef, Nurse, Teacher, Accountant, Sales Manager, Software Engineer, Designer, Project Manager, General Worker, or start blank.',
  },
  {
    question: 'What paper sizes does the PDF download support?',
    answer:
      'On the final Explore CV screen, you can pick A4 (210 x 297 mm), US Letter (8.5 x 11 in), or US Legal (8.5 x 14 in). Both the preview aspect ratio and exported PDF match your selection.',
  },
  {
    question: 'How does automatic draft saving work if I refresh the browser?',
    answer:
      'Your selected template, profession, page size, uploaded photo, and edited fields save automatically in browser localStorage. Reopening the CV Maker restores your exact stage until you click Reset Draft.',
  },
  {
    question: 'Can I edit my hobbies and add multiple jobs or schools?',
    answer:
      'Yes. Inside the Live Editor below the top preview, dedicated tabs let you customize Name and Photo, Summary, multiple Work Experiences, multiple Schools, Core Skills, Languages, Certifications, and Hobbies.',
  },
  {
    question: 'Is the exported PDF ATS-friendly and text-selectable?',
    answer:
      'English 1-click PDFs use selectable vector text for ATS parsing. Bengali and Arabic 1-click PDFs export high-DPI image pages (non-selectable) to preserve ligatures and RTL layout—use "Print / Save Searchable PDF" when selectable Unicode text is needed.',
  },
  {
    question: 'Should I upload a portrait photo on my resume?',
    answer:
      'Photo norms vary by country and industry. Continental Europe and parts of Asia frequently expect headshots, while US, UK, and Canadian hiring portals often prefer photo-free CVs. Photos are strictly optional.',
  },
  {
    question: 'Can I combine certificates or compress my exported CV PDF?',
    answer:
      'Yes. After downloading your CV PDF, you can attach trade licenses or reference letters using Merge PDF, or reduce file weight for portal size limits using PDF Compressor.',
  },
] as const;

export const REFERENCES = [
  {
    label: 'ISO 32000-1 PDF Document Specification',
    url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
    note: 'Standard governing portable A4, Letter, and Legal PDF geometry, vector text streams, and embedded images.',
  },
  {
    label: 'W3C Web Accessibility Initiative (WCAG 2.2)',
    url: 'https://www.w3.org/TR/WCAG22/',
    note: 'Guidelines for mobile touch targets, semantic headings, and accessible form controls.',
  },
  {
    label: 'MDN: Web Storage API (localStorage) & Blob API',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
    note: 'Browser-native APIs used for local draft auto-save and zero-upload PDF downloads.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Merge PDF', path: '/merge-pdf/' },
  { label: 'PDF Compressor', path: '/pdf-compressor/' },
  { label: 'Image Resizer', path: '/image-resizer/' },
  { label: 'All AHADEX Tools', path: '/' },
] as const;
