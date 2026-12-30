/**
 * Localized EN, BN, and AR editorial copy for the 6-step Blur Photo Fullscreen
 * Studio visual guide — built from real screenshots of every control and setting.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Step-by-Step Visual Guide: How to Blur Faces & Redact Photos',
    intro:
      'Follow these six annotated screenshots captured directly from the live AHADEX Blur Studio to open a photo privately, zoom with two fingers on mobile, apply seamless frosted blur with resize handles or the soft brush, manage layers and history, compare Before vs After, and export a permanently flattened image.',
    steps: [
      {
        stepNumber: 1,
        title: 'Load a Photo Privately (or Try the Demo)',
        caption:
          'Figure 1 — The Dark Obsidian upload studio processes every pixel strictly inside your browser.',
        alt: 'AHADEX Blur Studio upload card highlighting the dashed dropzone and Try Sample Demo button.',
        summary:
          'Drop a screenshot, receipt, ID photo, or portrait directly into the upload box. Nothing leaves your phone or computer. Not ready with a file yet? Tap Try Sample Demo to test every studio control immediately on a fictional pass and receipt.',
        proTipLabel: 'Pro tip',
        proTip:
          'You can switch the upload studio between Dark and Light modes anytime using the top-right toggle without losing loaded images.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Dropzone',
            explanation:
              'Drag any JPG, PNG, or WebP file (up to 25 MB) straight from your desktop folder into this dashed frame, or click once to browse. On Android or iPhone, tap here to choose from Camera Roll, Screenshots, or Files. All decoding and blurring happen in local browser memory so private documents stay off third-party servers.',
          },
          {
            id: 'sample-demo',
            pointerLabel: 'Try Demo',
            explanation:
              'Click Try Sample Demo to open a fictional member pass, license plate (DXB 48291), and receipt inside the Fullscreen Studio so you can practice Smart detection, Soft Brush strokes, Blur %, and Before/After comparisons before editing your own photo.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Navigate the Fullscreen Studio & 2-Finger Zoom',
        caption:
          'Figure 2 — Photos open centered in a distraction-free fullscreen canvas with a minimized floating badge.',
        alt: 'Fullscreen Blur Studio highlighting the Close button, minimized Layers and History badge, and zoom control.',
        summary:
          'As soon as a photo loads, the studio expands into a full-screen workspace inspired by desktop photo editors. Use two fingers on mobile (or scroll wheel on desktop) to zoom in and inspect tiny text before blurring.',
        proTipLabel: 'Pro tip',
        proTip:
          'Tapping the top-left Close (×) button returns you to the normal page while keeping every blur stroke, layer, and undo step safely preserved.',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'Close (×)',
            explanation:
              'Click × whenever you want to exit fullscreen and read the guide below or scroll the page. Your edits stay intact, and clicking Open Fullscreen Editor brings you straight back to the exact same canvas state and zoom level.',
          },
          {
            id: 'floating-badge',
            pointerLabel: 'History Badge',
            explanation:
              'By default, Layers and History stay minimized into this sleek glass corner badge so the photo stays completely unobstructed. Tap it anytime to expand the floating panel, switch between Layers and History, or collapse it again with the — button.',
          },
          {
            id: 'zoom-pinch',
            pointerLabel: 'Zoom Controls',
            explanation:
              'Use the − / + buttons (or pinch with two fingers on touchscreens, or scroll wheel on laptops) to zoom from 80% up to 400%. Switch to Move (or hold Space + drag) to pan across zoomed details comfortably.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Apply Soft Frosted Blur with 4-Corner Resize Handles',
        caption:
          'Figure 3 — Soft 25% frosted blur keeps text silhouettes gently obscured without harsh white blocks.',
        alt: 'Fullscreen Studio showing a softly blurred license plate with 4 corner resize handles, preset buttons, and blur slider.',
        summary:
          'Choose Box (or Oval) to drag a clean feathered rectangle over a license plate, email, or phone line. Grab any of the four circular corner handles to resize precisely—or drag inside the selection to reposition it.',
        proTipLabel: 'Pro tip',
        proTip:
          'Start at 25% Natural for smooth frosted blur on receipts and plates; bump up to 45% or 75% (or switch to Pixelate / Solid Redact) when hiding sensitive bank or ID numbers.',
        callouts: [
          {
            id: 'plate-resize-handles',
            pointerLabel: 'Resize Handles',
            explanation:
              'Every selected Box or Oval displays four Photoshop-style corner handles and a red × button to remove just that mark. When you tap away or add another stroke, the dashed outline disappears cleanly so you can judge the finished seamless blur naturally.',
          },
          {
            id: 'blur-presets',
            pointerLabel: 'Blur Presets',
            explanation:
              'Tap 15% Soft, 25% Natural, 45% Medium, or 75% Strong to instantly tune the active layer. Soft presets feather edges smoothly into white paper and bright backgrounds without leaving distracting opaque rectangles.',
          },
          {
            id: 'blur-slider',
            pointerLabel: 'Strength Slider',
            explanation:
              'Drag the live percentage slider smoothly from 5% to 100% to dial in the exact frosted density you want. Every stroke on the active layer updates in real time.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Paint Uneven Areas with Brush & Manage History',
        caption:
          'Figure 4 — Multiple brush strokes accumulate inside Layer 1 while every step logs inside History.',
        alt: 'Fullscreen Studio with Brush tool active, blurred ID and address lines, and expanded floating History panel.',
        summary:
          'When Smart AI cannot cleanly outline curved, tilted, or uneven text, switch to Brush and paint right across the exact characters. Every stroke belongs to the same Layer 1 by default and records individually in History.',
        proTipLabel: 'Pro tip',
        proTip:
          'Made a slightly too wide stroke? Hit Undo (top bar) once to roll back just that last stroke without losing any earlier blur work.',
        callouts: [
          {
            id: 'brush-tool',
            pointerLabel: 'Brush Tool',
            explanation:
              'Select Brush to activate a velvety soft round brush with feathered edges and reveal the Brush Size slider on the right. Trace across diagonal text, curved faces, or handwritten notes with your finger or mouse.',
          },
          {
            id: 'floating-history',
            pointerLabel: 'Floating History',
            explanation:
              'Click any row inside the History list (Photo loaded, Added box blur, Brush blur stroke) to jump instantaneously back or forward in time. Use Clear all blurs to reset marks in one click, or tap — to tuck the panel back into the corner badge.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'Create Extra Layers Explicitly with + Layer',
        caption:
          'Figure 5 — Single-layer-first workflow keeps editing simple, while + Layer gives full desktop layer control.',
        alt: 'Fullscreen Studio highlighting the + Layer dock button and expanded floating Layers panel with Layer 2, Layer 1, and locked Original Photo.',
        summary:
          'Unlike cluttered editors that spawn a new layer on every single click, AHADEX keeps all related strokes inside Layer 1 automatically. Tap + Layer only when you want separate blur styles, strengths, or independent visibility toggles.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep faces on Layer 1 at 45% Blur and switch Layer 2 to Solid Redact or Pixelate for bank numbers—then toggle each eye icon independently.',
        callouts: [
          {
            id: 'add-layer-dock',
            pointerLabel: '+ Layer Button',
            explanation:
              'Tap + Layer in the bottom dock whenever you want a fresh independent layer (Layer 2, Layer 3, etc.). Every new mark you draw lands on the selected active layer until you pick another one.',
          },
          {
            id: 'layers-panel',
            pointerLabel: 'Layers Panel',
            explanation:
              'Inside the Layers tab you can add layers, toggle the Eye icon to temporarily show/hide an entire group of blurs, delete a layer cleanly with ×, or verify that your locked Original Photo underneath remains safely untouched.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'Compare Before / After & Export Permanently',
        caption:
          'Figure 6 — Slide the center handle to verify sharp original vs seamlessly blurred result before downloading.',
        alt: 'Fullscreen Studio in Before and After split comparison mode pointing to the draggable handle and top-right Export button.',
        summary:
          'Tap Before / After in the top bar to open a live split divider across your canvas. Slide left and right to confirm no stray digits or reflections peek out, then pick PNG, JPG, or WebP and click Export.',
        proTipLabel: 'Pro tip',
        proTip:
          'Exporting permanently bakes blurred pixels into a flat raster image (no recoverable hidden layers), ensuring private details cannot be uncovered later.',
        callouts: [
          {
            id: 'compare-handle',
            pointerLabel: 'Compare Slider',
            explanation:
              'Drag the <> handle smoothly across the photo (or use the bottom slider) to inspect raw pixels on the left against your finished redactions on the right. Click Exit Compare anytime to continue refining.',
          },
          {
            id: 'export-button',
            pointerLabel: 'Export Button',
            explanation:
              'Select PNG for razor-sharp screenshots and text receipts, or JPG/WebP for smaller camera photos. Clicking Export renders and prepares a clean flattened download directly in your browser.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: কীভাবে ছবি ব্লার ও মুখ ঝাপসা করবেন',
    intro:
      'আসল AHADEX Blur Studio থেকে নেওয়া এই ছয়টি চিহ্নিত স্ক্রিনশট দেখে জানুন কীভাবে নিরাপদে ছবি ওপেন করবেন, মোবাইলে দুই আঙুলে জুম করবেন, সফট ফ্রস্টেড ব্লার ও রিসাইজ হ্যান্ডেল ব্যবহার করবেন, লেয়ার ও হিস্ট্রি নিয়ন্ত্রণ করবেন, আগে-পরের পার্থক্য দেখবেন এবং স্থায়ীভাবে ফাইনাল ছবি ডাউনলোড করবেন।',
    steps: [
      {
        stepNumber: 1,
        title: 'নিরাপদে ছবি লোড করুন (অথবা ডেমো দিয়ে প্র্যাকটিস করুন)',
        caption: 'চিত্র ১ — ডার্ক অবসিডিয়ান আপলোড স্টুডিও সম্পূর্ণভাবে আপনার ব্রাউজারের ভেতরেই কাজ করে।',
        alt: 'AHADEX Blur Studio আপলোড কার্ডে ড্রপজোন ও Try Sample Demo বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'স্ক্রিনশট, রসিদ, আইডি কার্ড বা মুখের ছবি সরাসরি এই আপলোড বক্সে ড্র্যাগ করুন। কোনো ছবিই সার্ভারে আপলোড হয় না। হাতে ছবি না থাকলে Try Sample Demo বাটনে ক্লিক করে নমুনা কার্ড ও রসিদ দিয়েই সব ফিচার টেস্ট করতে পারবেন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ডানদিকের উপরের বাটন দিয়ে যেকোনো সময় Dark বা Light থিম পরিবর্তন করতে পারবেন, এতে কোনো কাজ হারাবে না।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ড্রপজোন',
            explanation:
              'কম্পিউটার থেকে JPG, PNG বা WebP (সর্বোচ্চ ২৫ MB) ছবি এখানে টেনে ছাড়ুন বা ক্লিক করে বেছে নিন। মোবাইলে (Android/iPhone) ট্যাপ করে গ্যালারি বা Screenshots থেকে ছবি নিন। সব প্রসেসিং লোকাল মেমোরিতেই হয় বলে ব্যক্তিগত তথ্য সম্পূর্ণ সুরক্ষিত থাকে।',
          },
          {
            id: 'sample-demo',
            pointerLabel: 'ডেমো ছবি',
            explanation:
              'Try Sample Demo-তে ট্যাপ করলে একটি কাল্পনিক মেম্বার পাস, নম্বর প্লেট (DXB 48291) ও রসিদ সরাসরি ফুলস্ক্রিন স্টুডিওতে খুলে যাবে, যাতে নিজের ছবির আগে সব টুল সহজেই প্র্যাকটিস করতে পারেন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফুলস্ক্রিন স্টুডিও ও ২-আঙুলে জুম ব্যবহার',
        caption: 'চিত্র ২ — ছবি লোড হলেই ডেক্সটপ ফটো এডিটরের মতো পরিষ্কার ফুলস্ক্রিন ক্যানভাস খুলে যায়।',
        alt: 'ফুলস্ক্রিন Blur Studio স্ক্রিনে Close বাটন, মিনিমাইজড Layers ও History ব্যাজ এবং জুম কন্ট্রোল দেখানো হয়েছে।',
        summary:
          'ছবি আপলোড করার সাথে সাথেই পুরো স্ক্রিনজুড়ে এডিটর খুলে যাবে। মোবাইলে দুই আঙুলে (পিঞ্চ করে) বা কম্পিউটারে মাউস হুইলে জুম করে ছোট লেখা বা সূক্ষ্ম অংশ বড় করে এডিট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'উপরের বামের × বাটনে চাপ দিলে আপনার সব ব্লার ও লেয়ার অক্ষত রেখেই সাধারণ পেজে ফিরে যেতে পারবেন।',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'বন্ধ করুন (×)',
            explanation:
              'গাইড পড়তে বা নিচে স্ক্রল করতে চাইলে × বাটনে চাপুন। আপনার সব এডিট সেভ থাকে; পরে Open Fullscreen Editor-এ ট্যাপ করলেই আবার আগের জায়গা থেকে কাজ শুরু করা যাবে।',
          },
          {
            id: 'floating-badge',
            pointerLabel: 'হিস্ট্রি ব্যাজ',
            explanation:
              'ছবি পুরোপুরি পরিষ্কার দেখানোর জন্য Layers ও History ডিফল্টভাবে ছোট এই গ্লাস ব্যাজ হিসেবে কোণায় থাকে। ক্লিক করলেই ভাসমান প্যানেল খুলবে এবং — বাটনে আবার মিনিমাইজ হয়ে যাবে।',
          },
          {
            id: 'zoom-pinch',
            pointerLabel: 'জুম কন্ট্রোল',
            explanation:
              '− / + বাটন (বা মোবাইলে দুই আঙুলে পিঞ্চ / ডেক্সটপে স্ক্রল হুইল) দিয়ে ৮০% থেকে ৪০০% পর্যন্ত জুম করতে পারবেন। Move মোডে গিয়ে (বা Space চেপে ড্র্যাগ করে) জুম করা ছবি ডানে-বামে সরানো যায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'সফট ফ্রস্টেড ব্লার ও ৪-কোণার রিসাইজ হ্যান্ডেল',
        caption:
          'চিত্র ৩ — ২৫% সফট ফ্রস্টেড ব্লার লেখাকে সাদা ব্লক না বানিয়ে সুন্দর ও প্রাকৃতিকভাবে ঝাপসা রাখে।',
        alt: 'নম্বর প্লেটের ওপর সফট ব্লার বক্স, ৪-কোণার রিসাইজ হ্যান্ডেল, প্রিসেট ও ব্লার স্লাইডার দেখানো হয়েছে।',
        summary:
          'Box বা Oval সিলেক্ট করে নম্বর প্লেট, ইমেইল বা ফোন নম্বরের ওপর ড্র্যাগ করুন। এরপর চার কোণার গোল হ্যান্ডেল ধরে ফটোশপের মতো ছোট-বড় করুন বা ভেতরে টেনে জায়গা বদলান।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'সাধারণ ও ন্যাচারাল লুকের জন্য 25% Natural দারুণ কাজ করে; তবে ব্যাংক বা গোপন আইডি নম্বরের জন্য 45%–75% বা Pixelate / Solid Redact ব্যবহার করা নিরাপদ।',
        callouts: [
          {
            id: 'plate-resize-handles',
            pointerLabel: 'রিসাইজ হ্যান্ডেল',
            explanation:
              'সিলেক্ট করা যেকোনো Box বা Oval-এর চার কোণায় রিসাইজ হ্যান্ডেল এবং উপরে একটি লাল × ডিলিট বাটন থাকে। অন্য কোথাও ক্লিক করলে বর্ডার অদৃশ্য হয়ে একদম সিমলেস ব্লার প্রিভিউ দেখা যায়।',
          },
          {
            id: 'blur-presets',
            pointerLabel: 'ব্লার প্রিসেট',
            explanation:
              'এক ট্যাপেই 15% Soft, 25% Natural, 45% Medium অথবা 75% Strong সেট করুন। ফেদার করা নরম ধার সাদা কাগজ বা হালকা ব্যাকগ্রাউন্ডের সাথে খুব সুন্দরভাবে মিশে যায়।',
          },
          {
            id: 'blur-slider',
            pointerLabel: 'শক্তি স্লাইডার',
            explanation:
              '৫% থেকে ১০০% পর্যন্ত লাইভ স্লাইডার ঘুরিয়ে পছন্দমতো ব্লারের মাত্রা ঠিক করুন—সিলেক্ট করা লেয়ারের সব স্ট্রোক সাথে সাথে আপডেট হবে।',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'আঁকাবাঁকা অংশে ব্রাশ ও ভাসমান হিস্ট্রি নিয়ন্ত্রণ',
        caption: 'চিত্র ৪ — একাধিক ব্রাশ স্ট্রোক একই Layer 1-এ জমা হয় এবং প্রতিটি ধাপ History-তে থাকে।',
        alt: 'Brush টুল সিলেক্ট করা অবস্থায় ব্লার করা আইডি ও ঠিকানা এবং খোলা History প্যানেল।',
        summary:
          'আঁকাবাঁকা বা উঁচু-নিচু লেখায় AI পুরোপুরি মার্ক করতে না পারলে Brush নিয়ে সরাসরি আঙুল বা মাউস দিয়ে ঘষে দিন। ডিফল্টভাবে সব স্ট্রোক একই Layer 1-এ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'হাত দিয়ে ব্লার করতে গিয়ে বেশি ঝাপসা হয়ে গেলে উপরের Undo বাটনে চাপ দিন—শুধু শেষের স্ট্রোকটিই পরিষ্কার হয়ে যাবে।',
        callouts: [
          {
            id: 'brush-tool',
            pointerLabel: 'ব্রাশ টুল',
            explanation:
              'Brush সিলেক্ট করলে ডানপাশে Brush Size স্লাইডার দেখাবে। নরম ফেদার করা ব্রাশ দিয়ে বাঁকা লেখা, হাতের লেখা বা মুখের অংশ খুব মসৃণভাবে ব্লার করতে পারবেন।',
          },
          {
            id: 'floating-history',
            pointerLabel: 'ভাসমান হিস্ট্রি',
            explanation:
              'History তালিকার যেকোনো ধাপে (Photo loaded, Added box blur, Brush blur stroke) ক্লিক করে সরাসরি সেই অবস্থায় ফিরে যেতে পারবেন। সব মুছতে Clear all blurs চাপুন অথবা — দিয়ে মিনিমাইজ করুন।',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'প্রয়োজনে + Layer দিয়ে আলাদা লেয়ার যোগ করুন',
        caption:
          'চিত্র ৫ — ডিফল্টভাবে একটি লেয়ারেই সব কাজ হয়, আর + Layer দিলে ডেক্সটপের মতো মাল্টি-লেয়ার পাওয়া যায়।',
        alt: 'নিচের ডকে + Layer বাটন এবং খোলা Layers প্যানেলে Layer 2, Layer 1 ও লক করা Original Photo দেখানো হয়েছে।',
        summary:
          'বারবার ক্লিক করলেই অযথা নতুন লেয়ার তৈরি হবে না। শুধু আলাদা ব্লার স্টাইল বা আলাদাভাবে হাইড/শো করার দরকার হলেই + Layer বাটনে চাপ দিয়ে Layer 2 তৈরি করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'মুখ ঢাকতে Layer 1-এ 45% Blur রাখুন এবং ব্যাংক নম্বরের জন্য Layer 2-এ Pixelate বা Solid Redact ব্যবহার করুন—পরে চোখের আইকন দিয়ে আলাদাভাবে যাচাই করুন।',
        callouts: [
          {
            id: 'add-layer-dock',
            pointerLabel: '+ Layer বাটন',
            explanation:
              'নিচের ডকের + Layer বাটনে ট্যাপ করলেই নতুন স্বাধীন লেয়ার তৈরি হবে। এরপর যা ব্লার করবেন তা সেই অ্যাক্টিভ লেয়ারেই জমা হবে।',
          },
          {
            id: 'layers-panel',
            pointerLabel: 'লেয়ার প্যানেল',
            explanation:
              'Layers ট্যাব থেকে চোখের আইকনে ক্লিক করে পুরো লেয়ার লুকানো বা দেখানো যায়, × দিয়ে ডিলিট করা যায় এবং নিচের Original Photo লক হয়ে নিরাপদে থাকে।',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'আগে ও পরে তুলনা করে স্থায়ীভাবে ডাউনলোড করুন',
        caption: 'চিত্র ৬ — মাঝের স্লাইডার সরিয়ে মূল ছবি ও ব্লার করা ছবি পাশাপাশি মিলিয়ে নিন।',
        alt: 'Before / After তুলনামূলক স্ক্রিনে মাঝের হ্যান্ডেল ও উপরের ডানে Export বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'উপরের Before / After বাটনে ট্যাপ করে মাঝের হ্যান্ডেল ডানে-বামে টানুন। কোনো সংখ্যা বা লেখার ধার বেরিয়ে নেই নিশ্চিত হলে PNG, JPG বা WebP বেছে Export করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'এক্সপোর্ট করলে ব্লার স্থায়ীভাবে ছবির পিক্সেলে বসে যায়, তাই ডাউনলোডের পর কেউ আর গোপন তথ্য ফিরিয়ে আনতে পারবে না।',
        callouts: [
          {
            id: 'compare-handle',
            pointerLabel: 'তুলনা স্লাইডার',
            explanation:
              'মাঝের <> হ্যান্ডেল বা নিচের স্লাইডার সরিয়ে বামের মূল ছবি ও ডানের এডিট করা ছবি সহজেই যাচাই করুন। কাজ বাকি থাকলে Exit Compare চাপুন।',
          },
          {
            id: 'export-button',
            pointerLabel: 'এক্সপোর্ট বাটন',
            explanation:
              'স্ক্রিনশট ও লেখার স্পষ্টতার জন্য PNG এবং ক্যামেরার ছবির ছোট সাইজের জন্য JPG বা WebP বেছে Export বাটনে চাপলেই ফাইনাল ছবি তৈরি হয়ে যাবে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: طريقة تمويه وتغبيش الصور وطمس الوجه',
    intro:
      'اتبع لقطات الشاشة الست المأخوذة مباشرة من استوديو AHADEX Blur لفتح الصورة بخصوصية، والتكبير بإصبعين على الهاتف، وتطبيق تمويه ناعم بمقابض تغيير الحجم أو الفرشاة، وإدارة الطبقات والسجل، والمقارنة بين قبل وبعد قبل التصدير النهائي.',
    steps: [
      {
        stepNumber: 1,
        title: 'حمّل صورتك محليًا (أو جرّب الصورة التجريبية)',
        caption: 'الشكل ١ — يعمل استوديو الرفع الداكن بالكامل داخل متصفحك دون رفع ملفاتك.',
        alt: 'بطاقة رفع أداة تمويه الصور توضح منطقة الإفلات وزر Try Sample Demo.',
        summary:
          'اسحب لقطة الشاشة أو الإيصال أو صورة الهوية مباشرة إلى إطار الرفع. تبقى جميع البيانات داخل جهازك. يمكنك أيضًا النقر على Try Sample Demo لاختبار كل الأدوات فورًا على بطاقة وإيصال تجريبيين.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك التبديل بين الوضع الداكن والفاتح من الزر العلوي في أي وقت دون فقدان عملك.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'منطقة الرفع',
            explanation:
              'اسحب أي صورة JPG أو PNG أو WebP (حتى 25 ميجابايت) مباشرة هنا أو انقر لاختيارها. على الهاتف اضغط لاختيار صورة من المعرض أو لقطات الشاشة؛ تتم المعالجة محليًا لحماية خصوصيتك.',
          },
          {
            id: 'sample-demo',
            pointerLabel: 'تجربة سريعة',
            explanation:
              'يفتح زر Try Sample Demo بطاقة عضوية ولوحة سيارة (DXB 48291) وإيصالًا وهميًا داخل المحرر لتجربة الكشف الذكي والفرشاة ونسبة التمويه قبل تعديل صورك الخاصة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'التنقل في وضع ملء الشاشة والتكبير بإصبعين',
        caption: 'الشكل ٢ — تُفتح الصورة في مساحة عمل بملء الشاشة مع شارة مصغّرة للسجل والطبقات.',
        alt: 'استوديو التمويه بملء الشاشة يوضح زر الإغلاق وشارة الطبقات والسجل وأدوات التكبير.',
        summary:
          'فور تحميل الصورة، يتحول المحرر إلى واجهة كاملة شبيهة ببرامج سطح المكتب. استخدم إصبعين على الهاتف أو عجلة الماوس للتكبير وفحص التفاصيل الدقيقة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط على زر × في الأعلى للعودة إلى الصفحة العادية مع بقاء جميع التعديلات محفوظة.',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'إغلاق (×)',
            explanation:
              'يتيح لك زر × الخروج من وضع ملء الشاشة لقراءة الدليل أو التصفح مع الاحتفاظ بكل الطبقات وخطوات التراجع والعودة فورًا عبر زر فتح المحرر.',
          },
          {
            id: 'floating-badge',
            pointerLabel: 'شارة السجل',
            explanation:
              'تبقى الطبقات والسجل مصغّرة كشارة زجاجية في الزاوية لإبقاء الصورة واضحة بالكامل. اضغط عليها لفتح اللوحة العائمة أو زر — لتصغيرها مجددًا.',
          },
          {
            id: 'zoom-pinch',
            pointerLabel: 'أدوات التكبير',
            explanation:
              'استخدم أزرار − و + (أو القرص بإصبعين على الهاتف) للتكبير من 80% حتى 400%. بدّل إلى أداة Move للتحرك بسلاسة داخل الصورة المكبّرة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'تطبيق تمويه ناعم مع مقابض تغيير الحجم الأربعة',
        caption: 'الشكل ٣ — تمويه ضبابي ناعم بنسبة 25% يخفي النص دون تحويله إلى بقعة بيضاء صلبة.',
        alt: 'لوحة سيارة مموهة بنعومة مع أربعة مقابض لتغيير الحجم وأزرار النسب الجاهزة وشريط القوة.',
        summary:
          'اختر أداة Box أو Oval واسحب فوق لوحة السيارة أو البريد الإلكتروني. استخدم المقابض الدائرية الأربعة لتغيير الحجم بدقة أو اسحب من الداخل لنقل المربع.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'ابدأ بنسبة 25% لمظهر طبيعي ناعم، وارفعها إلى 45% أو 75% أو اختر Pixelate للبيانات المالية الحساسة.',
        callouts: [
          {
            id: 'plate-resize-handles',
            pointerLabel: 'مقابض الحجم',
            explanation:
              'تُظهر الأشكال المحددة أربعة مقابض احترافية وزر × أحمر لحذف التمويه وحده. تختفي الحدود المتقطعة تلقائيًا عند إلغاء التحديد لمعاينة النتيجة النهائية بانسيابية.',
          },
          {
            id: 'blur-presets',
            pointerLabel: 'نسب جاهزة',
            explanation:
              'بدّل بنقرة واحدة بين 15% Soft و25% Natural و45% Medium و75% Strong مع حواف متدرجة تندمج بنعومة مع الخلفيات الفاتحة.',
          },
          {
            id: 'blur-slider',
            pointerLabel: 'شريط القوة',
            explanation:
              'اسحب الشريط الحي من 5% إلى 100% لضبط كثافة التمويه بدقة؛ تتحدث جميع ضربات الطبقة النشطة فورًا.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'طلاء الأجزاء غير المنتظمة بالفرشاة وإدارة السجل',
        caption: 'الشكل ٤ — تتجمع جميع ضربات الفرشاة داخل Layer 1 وتُسجل كل خطوة في السجل.',
        alt: 'أداة الفرشاة نشطة مع نصوص مموهة ولوحة السجل العائمة مفتوحة.',
        summary:
          'عندما يصعب على الذكاء الاصطناعي تحديد الأسطر المائلة أو غير المستوية، انتقل إلى أداة Brush وامسح فوق الحروف مباشرة مع تسجيل كل ضربة بشكل منفصل في السجل.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'إذا تموهت مساحة أكبر قليلًا، اضغط Undo للتراجع عن آخر ضربة فقط دون التأثير على باقي العمل.',
        callouts: [
          {
            id: 'brush-tool',
            pointerLabel: 'أداة الفرشاة',
            explanation:
              'يُظهر اختيار Brush شريط Brush Size لضبط حجم الفرشاة الناعمة ذات الحواف المتدرجة وتغطية الخطوط المنحنية أو الكتابة اليدوية بسهولة.',
          },
          {
            id: 'floating-history',
            pointerLabel: 'لوحة السجل',
            explanation:
              'انقر على أي خطوة في History للعودة أو التقدم فورًا. استخدم Clear all blurs لمسح جميع التمويهات دفعة واحدة أو زر — لتصغير اللوحة.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'إضافة طبقات جديدة يدويًا عبر + Layer',
        caption: 'الشكل ٥ — تبقى البداية بسيطة في طبقة واحدة بينما يمنحك + Layer تحكمًا متقدمًا.',
        alt: 'زر + Layer في الشريط السفلي ولوحة الطبقات المفتوحة تعرض Layer 2 وLayer 1 والصورة الأصلية المقفلة.',
        summary:
          'بدل إنشاء طبقة جديدة مع كل نقرة، يجمع الاستوديو جميع الضربات داخل Layer 1 تلقائيًا. اضغط + Layer فقط عند الحاجة لفصل أساليب أو شدات تمويه مختلفة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'ضع الوجوه في Layer 1 بتمويه ناعم، واستخدم Layer 2 بتأثير Pixelate أو Solid لأرقام الحسابات البنكية.',
        callouts: [
          {
            id: 'add-layer-dock',
            pointerLabel: 'زر + Layer',
            explanation:
              'اضغط + Layer في الشريط السفلي لإنشاء طبقة مستقلة جديدة (Layer 2 وغيرها) بحيث تُرسم جميع الضربات التالية داخلها.',
          },
          {
            id: 'layers-panel',
            pointerLabel: 'لوحة الطبقات',
            explanation:
              'استخدم أيقونة العين لإظهار أو إخفاء أي طبقة مؤقتًا، أو زر × لحذفها، بينما تبقى الصورة الأصلية محمية ومقفلة في الأسفل.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'المقارنة بين قبل وبعد والتصدير الدائم',
        caption: 'الشكل ٦ — اسحب الفاصل الأوسط للتحقق من النتيجة النهائية قبل التنزيل.',
        alt: 'وضع المقارنة قبل وبعد مع تحديد المقبض الأوسط وزر التصدير العلوي.',
        summary:
          'اضغط Before / After لمقارنة الصورة الأصلية مع التمويه النهائي عبر فاصل منزلق، ثم اختر صيغة PNG أو JPG أو WebP واضغط Export.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'يدمج التصدير التمويه نهائيًا داخل بكسلات الصورة بحيث يستحيل استرجاع البيانات المخفية لاحقًا.',
        callouts: [
          {
            id: 'compare-handle',
            pointerLabel: 'شريط المقارنة',
            explanation:
              'اسحب المقبض الأوسط <> يمينًا ويسارًا للتأكد من عدم ظهور أي أرقام أو حواف مكشوفة، واضغط Exit Compare للعودة للتعديل.',
          },
          {
            id: 'export-button',
            pointerLabel: 'زر التصدير',
            explanation:
              'اختر PNG للقطات الشاشة والإيصالات الواضحة، أو JPG/WebP لتقليل حجم الصور، ثم اضغط Export لتنزيل النسخة المحمية فورًا.',
          },
        ],
      },
    ],
  },
};
