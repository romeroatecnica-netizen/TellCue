import type {LangCode, UiLocaleBundle} from '../types/story';

export const CANONICAL_ORIGIN = 'https://tellcue.bastelar.com';

export const SUPPORTED_LANGS: Array<{
  code: LangCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}> = [
  {code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr'},
  {code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr'},
  {code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr'},
  {code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr'},
  {code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr'},
  {code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl'},
  {code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr'},
  {code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr'},
  {code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr'},
  {code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr'},
];

export const VALID_LANG_SET = new Set<LangCode>(
  SUPPORTED_LANGS.map((item) => item.code),
);

export function getCanonicalUrl(lang: LangCode): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function detectInitialLang(savedLang?: string | null): LangCode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang')?.toLowerCase().slice(0, 2) as
      | LangCode
      | undefined;
    if (queryLang && VALID_LANG_SET.has(queryLang)) {
      return queryLang;
    }
  }

  if (savedLang && VALID_LANG_SET.has(savedLang as LangCode)) {
    return savedLang as LangCode;
  }

  if (typeof navigator !== 'undefined' && navigator.language) {
    const navLang = navigator.language.toLowerCase().slice(0, 2) as LangCode;
    if (VALID_LANG_SET.has(navLang)) {
      return navLang;
    }
  }

  return 'en';
}

export function syncBrowserUrlForLang(lang: LangCode): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (lang === 'en') {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', lang);
  }
  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

export function applySeoHeadTags(lang: LangCode, bundle: UiLocaleBundle): void {
  if (typeof document === 'undefined') return;

  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = bundle.dir;
  document.title = bundle.seo.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', bundle.seo.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', bundle.seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', bundle.seo.description);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', bundle.ogLocale);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', bundle.seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', bundle.seo.description);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const ensureAlternate = (hreflang: string, href: string) => {
    let link = document.head.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${hreflang}"]`,
    );
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  };

  ensureAlternate('x-default', getCanonicalUrl('en'));
  for (const item of SUPPORTED_LANGS) {
    ensureAlternate(item.code, getCanonicalUrl(item.code));
  }

  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'TellCue',
        url: canonicalUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        inLanguage: lang,
        description: bundle.seo.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        name: bundle.seo.howToName,
        description: bundle.seo.howToDescription,
        inLanguage: lang,
        step: bundle.seo.howToSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: bundle.guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let ldScript = document.getElementById('tellcue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'tellcue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLdPayload);
}
