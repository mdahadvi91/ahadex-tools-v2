/**
 * QR Code Generator tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'qr-code-generator',
  path: '/qr-code-generator/',
  title: 'QR Code Generator – Free Photo Badge QR Maker | AHADEX',
  description:
    'Create scannable QR codes for links, phone, WhatsApp, Wi-Fi, vCard, SMS, email, maps, events & UPI—standalone or overlaid as a badge on any photo.',
  locales: {
    en: {
      shortName: 'QR Code Generator',
      title: 'QR Code Generator – Free Photo Badge QR Maker | AHADEX',
      description:
        'Create scannable QR codes for links, phone, WhatsApp, Wi-Fi, vCard, SMS, email, maps, events & UPI—standalone or overlaid as a badge on any photo.',
    },
    bn: {
      shortName: 'QR কোড জেনারেটর',
      title: 'QR কোড জেনারেটর – ফটো ব্যাজ ও ফ্রি QR মেকার | AHADEX',
      description:
        'লিংক, ফোন নম্বর, WhatsApp, Wi-Fi, vCard, SMS, ইমেইল, লোকেশন, ইভেন্ট ও UPI-এর আসল QR কোড বানান—আলাদাভাবে অথবা যেকোনো ছবির ওপর ব্যাজ হিসেবে।',
    },
    ar: {
      shortName: 'مولد رمز QR',
      title: 'مولد رمز QR مجاناً – إنشاء QR مستقل أو شارة على الصورة',
      description:
        'أنشئ رموز QR حقيقية للروابط والهاتف وواتساب وWi-Fi وبطاقة vCard والرسائل والبريد والموقع والفعاليات والدفع—بشكل مستقل أو كشارة فوق أي صورة.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 18,
  requiresConsent: false,
};

export default manifest;
