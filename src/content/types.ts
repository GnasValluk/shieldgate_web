export type IconName =
  | "shield"
  | "scan"
  | "undo"
  | "wrench"
  | "devices"
  | "drive"
  | "lock"
  | "key"
  | "folder"
  | "terminal"
  | "file"
  | "alert"
  | "globe"
  | "check";

export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  icon: IconName;
  title: string;
  body: string;
};

export type Step = {
  title: string;
  body: string;
};

export type Shot = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export type SiteContent = {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    features: string;
    how: string;
    screens: string;
    download: string;
    changelog: string;
    github: string;
  };
  common: {
    download: string;
    viewSource: string;
    allReleases: string;
    readGuide: string;
    backHome: string;
    openInNewTab: string;
    language: string;
    menu: string;
    closeMenu: string;
    skipToContent: string;
    copy: string;
    copied: string;
    close: string;
    previousImage: string;
    nextImage: string;
  };
  home: {
    hero: {
      badge: string;
      title: string;
      accent: string;
      lead: string;
      primary: string;
      secondary: string;
      note: string;
      stats: Stat[];
    };
    strip: string[];
    problem: {
      eyebrow: string;
      title: string;
      lead: string;
      items: { title: string; body: string }[];
    };
    features: {
      eyebrow: string;
      title: string;
      lead: string;
      items: Feature[];
    };
    registry: {
      eyebrow: string;
      title: string;
      lead: string;
      columns: { title: string; items: string[] }[];
      note: string;
      link: string;
    };
    how: {
      eyebrow: string;
      title: string;
      lead: string;
      steps: Step[];
      image: { src: string; alt: string; caption: string };
    };
    shots: {
      eyebrow: string;
      title: string;
      lead: string;
      items: Shot[];
      hint: string;
    };
    detection: {
      eyebrow: string;
      title: string;
      lead: string;
      columns: { title: string; items: string[] }[];
      note: string;
    };
    privacy: {
      eyebrow: string;
      title: string;
      body: string;
      bullets: string[];
      cta: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      items: { q: string; a: string }[];
    };
    cta: {
      title: string;
      body: string;
      primary: string;
      secondary: string;
    };
  };
  downloadPage: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    unsignedNote: string;
    facts: { version: string; released: string; size: string; platform: string; license: string };
    factsLabels: { version: string; released: string; size: string; platform: string; license: string };
    requirements: { title: string; items: string[] };
    steps: { title: string; items: Step[] };
    verify: { title: string; body: string; command: string; note: string };
    cli: { title: string; body: string; commands: { cmd: string; description: string }[] };
    help: { title: string; body: string; links: LinkItem[] };
  };
  changelogPage: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lead: string;
    entries: { version: string; date: string; items: string[] }[];
    footerNote: string;
  };
  privacyPage: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lead: string;
    updated: string;
    summary: { title: string; paragraphs: string[] };
    data: {
      title: string;
      paragraphs: string[];
      tableHead: { file: string; contents: string };
      table: { file: string; contents: string }[];
      note: string;
    };
    badusb: { title: string; paragraphs: string[] };
    vt: {
      title: string;
      paragraphs: string[];
      sentTitle: string;
      sent: string[];
      notSentTitle: string;
      notSent: string[];
    };
    choices: { title: string; items: string[] };
    pipe: { title: string; paragraphs: string[] };
    contact: { title: string; body: string; linkLabel: string };
  };
  footer: {
    tagline: string;
    columns: { title: string; links: LinkItem[] }[];
    copyright: string;
    disclaimer: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
};
