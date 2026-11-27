export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type TechniqueCategory =
  | 'hooks'
  | 'twists'
  | 'callbacks'
  | 'pacing'
  | 'endings';

export type StoryStage = 'hook' | 'tension' | 'callback' | 'pause' | 'ending';

export interface ChallengeOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface TechniqueLocalized {
  title: string;
  tagline: string;
  howToApply: string;
  beforeFlat: string;
  afterAlive: string;
  challengePrompt: string;
  options: ChallengeOption[];
  scriptSnippet: string;
}

export interface TechniqueDefinition {
  id: string;
  category: TechniqueCategory;
  stage: StoryStage;
  locales: Record<LangCode, TechniqueLocalized>;
}

export interface StoryScript {
  id: string;
  title: string;
  hook: string;
  developmentAndCallback: string;
  plantedCue: string;
  twistAndEnding: string;
  notes: string;
  wpm: number;
  updatedAt: number;
}

export interface WorkspaceState {
  version: number;
  lang: LangCode;
  scripts: StoryScript[];
  activeScriptId: string;
  masteredIds: string[];
  bookmarkedIds: string[];
  challengeAnswers: Record<string, string>;
}

export interface GuideSection {
  id: string;
  anchor: string;
  title: string;
  lead: string;
  bullets: string[];
  contrastBad: string;
  contrastGood: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AffiliateItem {
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
}

export interface UiLocaleBundle {
  langName: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
  seo: {
    title: string;
    description: string;
    howToName: string;
    howToDescription: string;
    howToSteps: Array<{name: string; text: string}>;
  };
  nav: {
    techniques: string;
    arc: string;
    workshop: string;
    guide: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statMastered: string;
    statChallenges: string;
    statScripts: string;
  };
  categories: {
    all: string;
    hooks: string;
    twists: string;
    callbacks: string;
    pacing: string;
    endings: string;
  };
  library: {
    sectionTitle: string;
    sectionSubtitle: string;
    searchPlaceholder: string;
    filterBookmarked: string;
    filterMastered: string;
    resetFilters: string;
    howToLabel: string;
    beforeLabel: string;
    afterLabel: string;
    challengeLabel: string;
    correctTag: string;
    tryAgainTag: string;
    markMastered: string;
    masteredDone: string;
    bookmark: string;
    bookmarked: string;
    useInWorkshop: string;
    emptyState: string;
  };
  arc: {
    sectionTitle: string;
    sectionSubtitle: string;
    xAxisStart: string;
    xAxisMid: string;
    xAxisEnd: string;
    yAxisLabel: string;
    readyLabel: string;
    draftNeededLabel: string;
    stages: Record<
      StoryStage,
      {
        label: string;
        shortTime: string;
        description: string;
        tip: string;
      }
    >;
  };
  workshop: {
    sectionTitle: string;
    sectionSubtitle: string;
    newScript: string;
    loadSample: string;
    deleteScript: string;
    titleLabel: string;
    titlePlaceholder: string;
    paceLabel: string;
    paceSlow: string;
    paceNatural: string;
    paceFast: string;
    hookLabel: string;
    hookPlaceholder: string;
    devLabel: string;
    devPlaceholder: string;
    cueLabel: string;
    cuePlaceholder: string;
    twistLabel: string;
    twistPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    insertPause: string;
    wordsUnit: string;
    estTimeLabel: string;
    pausesUnit: string;
    timerTitle: string;
    timerStart: string;
    timerPause: string;
    timerReset: string;
    timerLap: string;
    timerTarget: string;
    exportJson: string;
    importJson: string;
    copyLink: string;
    linkCopied: string;
    printSheet: string;
    importSuccess: string;
    importError: string;
    sampleScript: {
      title: string;
      hook: string;
      developmentAndCallback: string;
      plantedCue: string;
      twistAndEnding: string;
      notes: string;
    };
  };
  ads: {
    sponsorNotice: string;
    midSlotLabel: string;
    footerSlotLabel: string;
  };
  guide: {
    sectionTitle: string;
    sectionSubtitle: string;
    flatLabel: string;
    aliveLabel: string;
    sections: GuideSection[];
    affiliateTitle: string;
    affiliateSubtitle: string;
    affiliateDisclosure: string;
    affiliates: AffiliateItem[];
    faqTitle: string;
    faqs: FaqItem[];
  };
  footer: {
    privacyNotice: string;
    copyright: string;
    canonicalLabel: string;
  };
  print: {
    sheetTitle: string;
    plantedCueLabel: string;
    notesLabel: string;
    savedTechniquesTitle: string;
    noSavedTechniques: string;
  };
}
