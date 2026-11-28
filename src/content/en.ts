import type { SiteContent } from "./types";

export const en: SiteContent = {
  meta: {
    title: "ShieldGate — Protect connections and repair the damage on Windows",
    description:
      "A Windows tool that checks peripheral devices, quarantines what looks wrong and repairs what got through. One .exe, no installer, no telemetry.",
    ogAlt: "ShieldGate - peripheral defense for Windows",
  },
  nav: {
    features: "Features",
    how: "How it works",
    screens: "Screenshots",
    download: "Download",
    changelog: "Changelog",
    github: "GitHub",
  },
  common: {
    download: "Download",
    viewSource: "View source",
    allReleases: "All releases",
    readGuide: "Read the guide",
    backHome: "Back to home",
    openInNewTab: "Opens in a new tab",
    language: "Language",
    menu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to content",
    copy: "Copy",
    copied: "Copied",
    close: "Close",
    previousImage: "Previous image",
    nextImage: "Next image",
  },
  home: {
    hero: {
      badge: "v3.3.1 · Windows 7+ · MIT",
      title: "Protect the connection.",
      accent: "Repair the damage.",
      lead: "ShieldGate checks removable drives, memory cards, phones and USB devices the moment they connect, quarantines what looks wrong, then cleans up and repairs what got through: startup entries, scheduled tasks, the registry, hidden files. One .exe. No installer, no telemetry.",
      primary: "Download 3.3.1",
      secondary: "View source",
      note: "694 KB · Free · Open source",
      stats: [
        { value: "694 KB", label: "Whole program" },
        { value: "0", label: "Network calls by default" },
        { value: "83", label: "Self-test checks" },
        { value: "7+", label: "Windows 7 and later" },
      ],
    },
    strip: [
      "No installer",
      "No drivers",
      "No Windows service to install",
      "Vietnamese and English",
    ],
    problem: {
      eyebrow: "The problem",
      title: "Malware does not stay on the drive.",
      lead: "A device that connects brings disguised files, fake folders and changes already written into Windows. Clean the drive without fixing the PC and the next plug-in starts it over.",
      items: [
        {
          title: "Data hidden behind a shell",
          body: "A shortcut or folder named like a document, pointing at a payload or a hidden folder. One wrong double-click is enough.",
        },
        {
          title: "Fake folders, encoded names",
          body: "Docusment instead of Documents. Documents renamed to Base64, with the payload sitting inside so the folder looks untouched.",
        },
        {
          title: "Poisoned files with a real signature",
          body: "1.exe is a validly signed Opera binary used as a decoy. A good signature does not make a file safe.",
        },
      ],
    },
    features: {
      eyebrow: "Features",
      title: "Enough to get the drive back, and the PC with it.",
      lead: "Not a full antivirus. ShieldGate focuses on removable devices and the damage malware leaves through them.",
      items: [
        {
          icon: "scan",
          title: "Scan a drive or a folder",
          body: "Pick a whole drive or any folder outside the system drive. The scan is read-only.",
        },
        {
          icon: "undo",
          title: "Quarantine you can undo",
          body: "Only the items you keep are touched. Files go to quarantine with a manifest and can be restored from Overview.",
        },
        {
          icon: "wrench",
          title: "Repair the PC too",
          body: "Run/RunOnce, Winlogon, MountPoints2, scheduled tasks, WMI, services and modified shortcuts. Registry keys are exported before any change.",
        },
        {
          icon: "devices",
          title: "Peripheral inventory",
          body: "USB, HID, Bluetooth, MTP and memory cards. Trust is keyed by VID/PID/serial, never by drive letter.",
        },
        {
          icon: "shield",
          title: "Protection policies",
          body: "Block AutoRun and autorun.inf, block Windows Script Host, write-protect removable drives, block execution from USB.",
        },
        {
          icon: "drive",
          title: "Cautious drive repair",
          body: "Diagnose, read-test, preview and back up, run chkdsk behind confirmations. Every write refuses the system drive.",
        },
      ],
    },
    registry: {
      eyebrow: "Registry protection",
      title: "A changed registry is damage too.",
      lead: "Malware edits Explorer keys so files stay hidden, locks Folder Options and Task Manager, or points the folder-open command at a payload. ShieldGate checks, backs up, then repairs, and reads every write back.",
      columns: [
        {
          title: "Checks",
          items: [
            "The Explorer folder-open command and DelegateExecute",
            ".exe associations, context menu, hidden-file settings",
            "Hidden, ShowSuperHidden and HideFileExt compared with this PC",
            "Policy locks on Task Manager, regedit and Folder Options, in HKCU and HKLM",
          ],
        },
        {
          title: "Repairs",
          items: [
            "A reg export backup before every write",
            "Every write is read back; a value that does not stick is reported as failed, not repaired",
            "Policy ShieldGate set is kept: if another program flips it, the value is restored and logged",
            "Explorer view flags restored in one click, without opening regedit",
          ],
        },
      ],
      note: "Policies you or an administrator set are treated as suggestions, not damage. ShieldGate does not change what you did not confirm.",
      link: "Read more in the guide",
    },
    how: {
      eyebrow: "How it works",
      title: "Three steps, no configuration.",
      lead: "Plug in, review the list, decide. Everything runs locally.",
      steps: [
        {
          title: "Plug in and scan",
          body: "ShieldGate reads file structure, folder markers, names and hashes. A renamed payload still matches.",
        },
        {
          title: "Review before acting",
          body: "Every item carries a reason and a risk score. Clear what you want to keep; nothing is deleted automatically.",
        },
        {
          title: "Quarantine and repair",
          body: "Remove payloads, restore document names, move data out of hidden folders, then fix what the malware wrote into Windows.",
        },
      ],
      image: {
        src: "/screenshots/drive-repair.png",
        alt: "ShieldGate drive repair page with diagnostics, backup and chkdsk",
        caption: "Drive repair: diagnose first, back up next, chkdsk behind a confirmation.",
      },
    },
    shots: {
      eyebrow: "Screenshots",
      title: "Inside the app.",
      lead: "A hand-drawn WinForms interface, no designer, rendered correctly at 100% and 200% DPI.",
      items: [
        {
          src: "/screenshots/overview.png",
          alt: "ShieldGate overview page",
          title: "Overview",
          caption: "Protection state, the last check and the quarantine.",
        },
        {
          src: "/screenshots/protect.png",
          alt: "ShieldGate protection page with policy switches",
          title: "Protection",
          caption: "One switch per policy, with a plain-language note and admin warnings where needed.",
        },
        {
          src: "/screenshots/devices.png",
          alt: "ShieldGate devices page with VID/PID and timeline",
          title: "Devices",
          caption: "VID/PID/serial, trust marks and the event timeline.",
        },
        {
          src: "/screenshots/drive-repair.png",
          alt: "ShieldGate drive repair page",
          title: "Drive repair",
          caption: "Diagnose, read-test, back up and run chkdsk behind confirmations.",
        },
      ],
      hint: "Click an image to enlarge.",
    },
    detection: {
      eyebrow: "Detection",
      title: "Read structure, not just names.",
      lead: "Renaming a payload does not get past the scanner. Rules and weights live in rules.json and can be updated without a rebuild.",
      columns: [
        {
          title: "On removable drives",
          items: [
            "Shortcuts pointing at hidden folders, drive roots or payloads",
            "autorun.inf read through shellexecute and shell\\…\\command",
            "Nameless folders, fake folders, desktop.ini with a system CLSID",
            ".dat/.ini/.db files carrying a PE header",
            "Double extensions, RLO characters, root scripts",
            ".url/.scf NTLM leaks, alternate data streams",
          ],
        },
        {
          title: "On the PC",
          items: [
            "Run/RunOnce, Winlogon, AppInit_DLLs, MountPoints2",
            "Hidden scheduled tasks and WMI event subscriptions",
            "Services or drivers pointing into user folders",
            "System process names running from the wrong path",
            "Modified Explorer keys",
            "Office macros flagged only, never auto-quarantined",
          ],
        },
      ],
      note: "The score gate comes from rules.json. Flag-only items are grouped separately so they do not bury real threats.",
    },
    privacy: {
      eyebrow: "Privacy",
      title: "No account. No telemetry.",
      body: "Everything stays in the local data folder, restricted to Administrators and SYSTEM while protection is on. VirusTotal is the only network feature: off by default, and it sends a SHA-256 only when you run --vt yourself.",
      bullets: [
        "No files, paths, machine names or history are sent",
        "The VirusTotal key is encrypted with DPAPI for your Windows account",
        "BadUSB counts keystroke timing, never key codes",
        "Uninstall removes the key; quarantine stays if you choose",
      ],
      cta: "Read the privacy policy",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked",
      items: [
        {
          q: "Is ShieldGate an antivirus?",
          a: "No. It handles removable devices and the damage malware leaves through them. It does not scan the whole system drive and does not replace Microsoft Defender.",
        },
        {
          q: "Does it need an installer or admin rights?",
          a: "Download the .exe and run it. Scanning, the device list and drive diagnostics work as a standard user. Background protection, write protection and registry repair need administrator rights through UAC.",
        },
        {
          q: "Can quarantined files be restored?",
          a: "Yes. Every file is stored with a manifest and can be restored from Overview. Nothing is deleted without a confirmation step.",
        },
        {
          q: "Does it send any data?",
          a: "Not by default. No telemetry and no update check. VirusTotal is off by default and receives a SHA-256 only when you run --vt.",
        },
        {
          q: "Does it run on Windows 7?",
          a: "Yes. The build targets .NET Framework 4.0 and runs on Windows 7 and later, x86 and x64.",
        },
        {
          q: "Why does SmartScreen warn me?",
          a: "Releases are not code-signed yet. Compare the SHA-256 in the release notes before running. The signing policy is in CODE_SIGNING.md.",
        },
        {
          q: "What does registry protection change?",
          a: "The Explorer folder-open command and DelegateExecute, .exe associations, hidden-file settings, and policy locks on Task Manager, regedit and Folder Options. Every change is preceded by a reg export and read back to confirm.",
        },
        {
          q: "Does it block BadUSB?",
          a: "No. It warns on a heuristic: a new untrusted keyboard typing at a non-human rate and then opening a shell from Explorer. It never disables a device and never reads keystrokes.",
        },
      ],
    },
    cta: {
      title: "One .exe. No installer.",
      body: "Download, run, choose a data folder. Version 3.3.1 supports Windows 7 and later, x86 and x64.",
      primary: "Download ShieldGate 3.3.1",
      secondary: "Read the guide",
    },
  },
  downloadPage: {
    meta: {
      title: "Download",
      description:
        "Download ShieldGate 3.3.1: a single 694 KB .exe for Windows 7 and later. No installer, no telemetry.",
    },
    eyebrow: "Download",
    title: "Download ShieldGate",
    lead: "Version 3.3.1 for Windows 7 and later. One .exe, no installer.",
    primary: "Download ShieldGate.exe",
    secondary: "All releases",
    unsignedNote:
      "Releases are not code-signed yet. Compare the SHA-256 in the release notes before running.",
    facts: {
      version: "3.3.1",
      released: "28 Nov 2026",
      size: "694 KB",
      platform: "Windows 7+ · x86/x64",
      license: "MIT",
    },
    factsLabels: {
      version: "Version",
      released: "Released",
      size: "Size",
      platform: "Platform",
      license: "License",
    },
    requirements: {
      title: "Requirements",
      items: [
        "Windows 7 or later, x86 or x64.",
        ".NET Framework 4.0. Included on Windows 8 and later.",
        "About 1 MB for the program; quarantine and backups are separate.",
        "No Internet, account or driver required.",
      ],
    },
    steps: {
      title: "First run",
      items: [
        {
          title: "Download and open ShieldGate.exe",
          body: "Scanning, the device list and drive diagnostics do not need administrator rights.",
        },
        {
          title: "Choose a data folder and language",
          body: "Defaults to C:\\ProgramData\\ShieldGate, or %LOCALAPPDATA% when that is not writable.",
        },
        {
          title: "Scan a drive in USB scan",
          body: "Pick a drive, review the list, clear items you want to keep, then quarantine.",
        },
        {
          title: "Turn on protection if you need it",
          body: "Background protection and write protection need administrator rights through UAC. Turn them off at any time.",
        },
      ],
    },
    verify: {
      title: "Verify the download",
      body: "Compare the SHA-256 with the value in the GitHub release notes.",
      command: "Get-FileHash .\\ShieldGate.exe -Algorithm SHA256",
      note: "Releases are not code-signed yet, so SmartScreen may warn. The signing policy is in CODE_SIGNING.md; until it is approved, SHA-256 is the check.",
    },
    cli: {
      title: "Use it from a terminal",
      body: "Read-only scans, JSON output, device inventory and drive diagnostics without opening the GUI.",
      commands: [
        {
          cmd: "ShieldGate.exe --scan E:\\ --json",
          description: "Read-only scan of a drive or folder, as JSON for scripts.",
        },
        {
          cmd: "ShieldGate.exe --devices",
          description: "List connected peripheral devices.",
        },
        {
          cmd: "ShieldGate.exe --repair E:\\",
          description: "Diagnose a drive without writing.",
        },
        {
          cmd: "ShieldGate.exe --status",
          description: "Show the protection state.",
        },
        {
          cmd: "ShieldGate.exe --vt <file>",
          description: "Look up a SHA-256 on VirusTotal when the feature is on.",
        },
      ],
    },
    help: {
      title: "After downloading",
      body: "The full guide, source code and privacy policy live on GitHub.",
      links: [
        { label: "User guide", href: "https://github.com/GnasValluk/shieldgate#readme", external: true },
        { label: "Privacy policy", href: "https://github.com/GnasValluk/shieldgate/blob/main/PRIVACY.md", external: true },
        { label: "Report a bug", href: "https://github.com/GnasValluk/shieldgate/issues", external: true },
      ],
    },
  },
  changelogPage: {
    meta: {
      title: "Changelog",
      description: "Release history for ShieldGate, from 1.0 through 3.3.1.",
    },
    eyebrow: "Changelog",
    title: "Changelog",
    lead: "Every release, newest first. Full notes and the binaries live in the GitHub releases.",
    entries: [
      {
        version: "3.3.1",
        date: "28 Nov 2026",
        items: [
          "First release after 3.0.1, so it ships 3.1, 3.2 and 3.3 together: fake-folder cleanup, stronger shortcut rules, registry protection.",
          "Switching tabs no longer misaligns a page you had scrolled; each page lays itself out and restores the offset.",
          "Wheel scrolling moves about 54 px per notch instead of jumping 120 px, and long descriptions are no longer clipped.",
          "The folder picker closes with one click.",
        ],
      },
      {
        version: "3.0.1",
        date: "26 Nov 2026",
        items: [
          "Fixes the folder picker reopening right after you closed it, which made cancelling take two clicks.",
          "Adds issue templates with the privacy rule and the out-of-scope list stated up front.",
        ],
      },
      {
        version: "3.0",
        date: "26 Nov 2026",
        items: [
          "A GUI without administrator rights can clean a whole drive while background protection, running as SYSTEM, does the work.",
          "The pipe takes one local client at a time and checks PID, image path, session, user SID and SHA-256 against the installed exe.",
          "Off by default; enable it with --pipe on as administrator. Folder scans keep using files and ACLs.",
        ],
      },
      {
        version: "2.1",
        date: "20 Nov 2026",
        items: [
          "Fixes the re-infection loop by reversing the order: stop processes and services, remove tasks and WMI subscriptions, then quarantine.",
          "A running process whose image sits next to known payloads is reported and its image queued for quarantine.",
          "Services and drivers are checked, and hidden scheduled tasks are read from their XML.",
          "Cleaning the same volume three times in ten minutes raises a warning and starts a read-only hunt for the source.",
        ],
      },
      {
        version: "2.0",
        date: "17 Nov 2026",
        items: [
          "Detection rules moved to rules.json and can be changed without a rebuild.",
          "New detectors for double extensions, right-to-left overrides, root scripts, NTLM leaks, alternate data streams and Office macros.",
          "Peripheral inventory, event timeline and the drive repair page.",
        ],
      },
      {
        version: "1.0",
        date: "16 Nov 2026",
        items: [
          "First stable release: scans drives, startup entries, tasks and user folders for shortcut-virus traces, with quarantine and restore.",
          "Explorer registry guard repairs folder commands, .exe associations and hidden-file settings, with a reg export before every change.",
          "Background protection scans on plug-in, rechecks removable roots every 10 seconds and lives in the tray.",
        ],
      },
    ],
    footerNote: "Older releases and the full source are on GitHub.",
  },
  privacyPage: {
    meta: {
      title: "Privacy",
      description:
        "ShieldGate has no account, no telemetry and sends nothing on its own. What it stores on the machine, in detail.",
    },
    eyebrow: "Privacy",
    title: "Data stays on the machine.",
    lead: "ShieldGate is a local tool. No account, no telemetry, no analytics, no update check.",
    updated: "Updated for 3.3.1",
    summary: {
      title: "Summary",
      paragraphs: [
        "ShieldGate does not contact the network unless you turn on VirusTotal and run a lookup yourself. Nothing is sent in the background.",
        "Everything ShieldGate writes stays in the local data folder: settings, detection rules, device trust, the event timeline, quarantine and backups.",
      ],
    },
    data: {
      title: "What stays on the machine",
      paragraphs: [
        "The default folder is C:\\ProgramData\\ShieldGate, or %LOCALAPPDATA%\\ShieldGate when ProgramData is not writable. While protection is on, only Administrators and SYSTEM can read it.",
      ],
      tableHead: { file: "File", contents: "Contents" },
      table: [
        { file: "settings.txt", contents: "Language, switches, scan counters, VirusTotal state and consent flag." },
        { file: "guard.cfg", contents: "The protection layers you chose." },
        { file: "rules.json", contents: "Detection rules and score weights." },
        { file: "devices.json", contents: "Instance ID, VID/PID, serial and device label." },
        { file: "events.tsv", contents: "Time, event kind, device or path, action result." },
        { file: "last_scan.txt", contents: "Result of the last machine check." },
        { file: "log\\shieldgate.log", contents: "Activity log, rotated at 5 MB." },
        { file: "quarantine\\", contents: "Quarantined files and manifests. Treat this folder as sensitive." },
        { file: "backup\\, repair\\", contents: "Windows configuration backups and drive backup markers." },
        { file: "vt.key", contents: "VirusTotal key, encrypted with DPAPI for the current Windows account." },
      ],
      note: "The log and the timeline can contain file paths and device names, but never file contents.",
    },
    badusb: {
      title: "Input timing (BadUSB)",
      paragraphs: [
        "While the tray icon runs and the BadUSB switch is on, ShieldGate registers Raw Input for keyboards and counts key events per device in 100 ms buckets. It reads only the device handle and the message time.",
        "ShieldGate never reads or stores key codes, scan codes, characters, clipboard data or window titles, and does not install a keyboard hook. Counters live in memory and are cleared after each burst or after 5 seconds without input.",
        "To decide whether to warn, the tray also polls processes once per second: only PID, parent PID, image name and creation time for cmd, powershell, pwsh, wscript, cscript and mshta. It never reads command lines. It warns at most once per device per 10 minutes and never disables a device.",
      ],
    },
    vt: {
      title: "VirusTotal",
      paragraphs: [
        "VirusTotal is off by default. It only works when you enable it on the Protection page, accept the one-time consent, save an API key and run ShieldGate.exe --vt <file> yourself.",
        "ShieldGate does not upload files and does not use VirusTotal results to quarantine anything automatically. Every lookup is started by you.",
      ],
      sentTitle: "What is sent",
      sent: [
        "The SHA-256 of that file, as part of the request URL.",
        "The API key in the x-apikey header.",
      ],
      notSentTitle: "What is not sent",
      notSent: [
        "File name, path, size or contents.",
        "Machine name, user name, device information or scan history.",
      ],
    },
    choices: {
      title: "Your choices",
      items: [
        "Do not enable VirusTotal if you do not want any network request.",
        "Remove the API key when you no longer need lookups.",
        "--uninstall keeps quarantine and drive backups; --purge-data deletes both. vt.key is always removed.",
        "The timeline exports to CSV or HTML; those files stay on your machine.",
      ],
    },
    pipe: {
      title: "Named pipe (off by default)",
      paragraphs: [
        "When pipe.enabled=1, the background process opens the local pipe \\\\.\\pipe\\ShieldGate.Engine.v1 for the GUI. Messages are JSON in memory and can contain a drive letter, plan/job ids, item counts and relative paths of findings; never file contents.",
        "The pipe rejects remote and anonymous clients and accepts only the installed GUI, pinned by path and SHA-256. Plans expire after 120 seconds or when the client disconnects.",
      ],
    },
    contact: {
      title: "Contact",
      body: "Bugs and privacy questions: open an issue on GitHub.",
      linkLabel: "Open GitHub Issues",
    },
  },
  footer: {
    tagline: "Peripheral defense for Windows. Local, open source, free.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Download", href: "/download" },
          { label: "Changelog", href: "/changelog" },
          { label: "Privacy", href: "/privacy" },
          { label: "Code signing policy", href: "https://github.com/GnasValluk/shieldgate/blob/main/CODE_SIGNING.md", external: true },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "GitHub", href: "https://github.com/GnasValluk/shieldgate", external: true },
          { label: "Issues", href: "https://github.com/GnasValluk/shieldgate/issues", external: true },
          { label: "Releases", href: "https://github.com/GnasValluk/shieldgate/releases", external: true },
          { label: "README", href: "https://github.com/GnasValluk/shieldgate#readme", external: true },
          { label: "Command line", href: "https://github.com/GnasValluk/shieldgate#command-line", external: true },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "MIT License", href: "https://github.com/GnasValluk/shieldgate/blob/main/LICENSE", external: true },
          { label: "PRIVACY.md", href: "https://github.com/GnasValluk/shieldgate/blob/main/PRIVACY.md", external: true },
          { label: "Source code", href: "https://github.com/GnasValluk/shieldgate", external: true },
        ],
      },
    ],
    copyright: "© 2026 GnasValluk. ShieldGate is released under the MIT License.",
    disclaimer:
      "Not affiliated with Microsoft. Windows is a trademark of Microsoft Corporation.",
  },
  notFound: {
    title: "This page does not exist.",
    body: "The link is wrong or the page has moved.",
    cta: "Back to home",
  },
};
