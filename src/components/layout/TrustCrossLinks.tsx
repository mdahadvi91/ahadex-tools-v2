import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';

interface TrustCrossLinksProps {
  /** Base route path (with trailing slash) to exclude from the list, e.g. "/terms/". */
  readonly currentPath: string;
}

const TRUST_LINKS_COPY = {
  en: {
    heading: 'Related Policies, Guides & Tools',
    description:
      'Review how AHADEX Tools protects your privacy, verify our service terms, or browse step-by-step browser guides and free utilities.',
    links: [
      { path: '/about/', label: 'About AHADEX Tools' },
      { path: '/contact/', label: 'Contact & Support' },
      { path: '/privacy-policy/', label: 'Privacy Policy' },
      { path: '/terms/', label: 'Terms of Service' },
      { path: '/cookie-policy/', label: 'Cookie Policy' },
      { path: '/disclaimer/', label: 'Disclaimer' },
      { path: '/guides/', label: 'Practical Guides' },
      { path: '/', label: 'Browse All Free Tools' },
    ],
  },
  bn: {
    heading: 'সংশ্লিষ্ট নীতিমালা, গাইড ও টুলসমূহ',
    description:
      'AHADEX Tools কীভাবে আপনার গোপনীয়তা রক্ষা করে তা জানুন, সেবার শর্তাবলি দেখুন অথবা ধাপে ধাপে গাইড ও ফ্রি ব্রাউজার টুলগুলো ব্রাউজ করুন।',
    links: [
      { path: '/about/', label: 'আমাদের সম্পর্কে' },
      { path: '/contact/', label: 'যোগাযোগ ও সাপোর্ট' },
      { path: '/privacy-policy/', label: 'গোপনীয়তা নীতি' },
      { path: '/terms/', label: 'ব্যবহারের শর্তাবলি' },
      { path: '/cookie-policy/', label: 'কুকি নীতি' },
      { path: '/disclaimer/', label: 'ডিসক্লেইমার' },
      { path: '/guides/', label: 'ব্যবহারিক গাইডসমূহ' },
      { path: '/', label: 'সব ফ্রি টুল দেখুন' },
    ],
  },
  ar: {
    heading: 'السياسات والأدلة والأدوات ذات الصلة',
    description:
      'تعرّف على كيفية حماية AHADEX Tools لخصوصيتك، وراجع شروط الخدمة، أو تصفّح الأدلة العملية وجميع الأدوات المجانية داخل المتصفح.',
    links: [
      { path: '/about/', label: 'عن AHADEX Tools' },
      { path: '/contact/', label: 'تواصل معنا والدعم' },
      { path: '/privacy-policy/', label: 'سياسة الخصوصية' },
      { path: '/terms/', label: 'شروط الخدمة' },
      { path: '/cookie-policy/', label: 'سياسة ملفات الارتباط' },
      { path: '/disclaimer/', label: 'إخلاء المسؤولية' },
      { path: '/guides/', label: 'الأدلة العملية' },
      { path: '/', label: 'تصفّح جميع الأدوات' },
    ],
  },
} as const;

export default function TrustCrossLinks({ currentPath }: TrustCrossLinksProps) {
  const { locale, localizePath } = useLocale();
  const copy = TRUST_LINKS_COPY[locale];
  const visibleLinks = copy.links.filter((item) => item.path !== currentPath);

  return (
    <section
      aria-labelledby="trust-cross-links-heading"
      className="mt-10 rounded-xl border border-slate-200/80 bg-white/60 p-5"
    >
      <h2
        id="trust-cross-links-heading"
        className="font-display text-lg font-semibold text-slate-900"
      >
        {copy.heading}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{copy.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {visibleLinks.map((item) => (
          <li key={item.path}>
            <Link
              to={localizePath(item.path)}
              className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50/50 hover:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
