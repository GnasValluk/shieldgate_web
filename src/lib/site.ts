export const site = {
  name: "ShieldGate",
  version: "3.3.1",
  releaseDate: "2026-11-28",
  size: "694 KB",
  license: "MIT",
  author: "GnasValluk",
  repo: "https://github.com/GnasValluk/shieldgate",
  issues: "https://github.com/GnasValluk/shieldgate/issues",
  releases: "https://github.com/GnasValluk/shieldgate/releases",
  latestRelease: "https://github.com/GnasValluk/shieldgate/releases/latest",
  download:
    "https://github.com/GnasValluk/shieldgate/releases/latest/download/ShieldGate.exe",
  readme: "https://github.com/GnasValluk/shieldgate#readme",
  registryDoc: "https://github.com/GnasValluk/shieldgate#protection",
  cli: "https://github.com/GnasValluk/shieldgate#command-line",
  codeSigning:
    "https://github.com/GnasValluk/shieldgate/blob/main/CODE_SIGNING.md",
  privacyDoc: "https://github.com/GnasValluk/shieldgate/blob/main/PRIVACY.md",
  licenseDoc: "https://github.com/GnasValluk/shieldgate/blob/main/LICENSE",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";
