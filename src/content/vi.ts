import type { SiteContent } from "./types";

export const vi: SiteContent = {
  meta: {
    title: "ShieldGate — Bảo vệ kết nối và khắc phục hậu quả trên Windows",
    description:
      "Công cụ Windows kiểm tra thiết bị ngoại vi, cách ly mối nguy và sửa những gì đã lọt vào máy. Một tệp .exe, không cần cài đặt, không telemetry.",
    ogAlt: "ShieldGate — bảo vệ thiết bị ngoại vi trên Windows",
  },
  nav: {
    features: "Tính năng",
    how: "Cách hoạt động",
    screens: "Ảnh chụp",
    download: "Tải xuống",
    changelog: "Lịch sử thay đổi",
    github: "GitHub",
  },
  common: {
    download: "Tải xuống",
    viewSource: "Xem mã nguồn",
    allReleases: "Tất cả bản phát hành",
    readGuide: "Đọc hướng dẫn",
    backHome: "Về trang chủ",
    openInNewTab: "Mở trong tab mới",
    language: "Ngôn ngữ",
    menu: "Mở menu",
    closeMenu: "Đóng menu",
    skipToContent: "Bỏ qua tới nội dung",
    copy: "Sao chép",
    copied: "Đã chép",
    close: "Đóng",
    previousImage: "Ảnh trước",
    nextImage: "Ảnh sau",
  },
  home: {
    hero: {
      badge: "v3.3.1 · Windows 7 trở lên · MIT",
      title: "Bảo vệ kết nối.",
      accent: "Khắc phục hậu quả.",
      lead: "ShieldGate kiểm tra ổ rời, thẻ nhớ, điện thoại và thiết bị USB ngay khi cắm vào, cách ly thứ nguy hiểm, rồi dọn dẹp và sửa những gì đã lọt vào Windows: mục khởi động, tác vụ hẹn giờ, Registry, tệp bị ẩn. Một tệp .exe, không cần cài đặt, không telemetry.",
      primary: "Tải bản 3.3.1",
      secondary: "Xem mã nguồn",
      note: "694 KB · Miễn phí · Mã nguồn mở",
      stats: [
        { value: "694 KB", label: "Toàn bộ chương trình" },
        { value: "0", label: "Kết nối mạng mặc định" },
        { value: "83", label: "Bài tự kiểm thử" },
        { value: "7+", label: "Windows 7 trở lên" },
      ],
    },
    strip: [
      "Không cần cài đặt",
      "Không driver",
      "Không cài dịch vụ hệ thống",
      "Tiếng Việt và English",
    ],
    problem: {
      eyebrow: "Vấn đề",
      title: "Mã độc không dừng ở ổ rời.",
      lead: "Thiết bị lạ cắm vào là mang theo tệp trá hình, thư mục giả và cả những gì đã ghi sẵn vào Windows. Chỉ dọn trên ổ mà không sửa máy thì lần cắm sau lại bắt đầu từ đầu.",
      items: [
        {
          title: "Dữ liệu bị giấu sau lớp vỏ",
          body: "Shortcut hoặc thư mục trùng tên tài liệu, trỏ vào payload hay thư mục ẩn. Mở nhầm một lần là đủ để lây.",
        },
        {
          title: "Thư mục giả, tên bị mã hoá",
          body: "Docusment thay cho Documents. Tài liệu bị đổi sang Base64, payload nằm lẫn bên trong để thư mục trông như còn nguyên.",
        },
        {
          title: "Tệp độc mang chữ ký thật",
          body: "1.exe là bản Opera được ký hợp lệ, dùng làm mồi. Chữ ký tốt không đủ để kết luận một tệp là an toàn.",
        },
      ],
    },
    features: {
      eyebrow: "Tính năng",
      title: "Đủ việc để lấy lại ổ và lấy lại máy.",
      lead: "Không phải antivirus toàn hệ thống. ShieldGate tập trung vào thiết bị ngoại vi và hậu quả của mã độc lây qua chúng.",
      items: [
        {
          icon: "scan",
          title: "Quét ổ rời và thư mục",
          body: "Chọn cả ổ hoặc một thư mục bất kỳ ngoài ổ hệ thống. Quét chỉ đọc, không sửa gì trên đĩa.",
        },
        {
          icon: "undo",
          title: "Cách ly có thể hoàn tác",
          body: "Chỉ xử lý mục bạn giữ lại. Tệp vào vùng cách ly kèm manifest và khôi phục được từ trang Tổng quan.",
        },
        {
          icon: "wrench",
          title: "Sửa hậu quả trên PC",
          body: "Run/RunOnce, Winlogon, MountPoints2, tác vụ hẹn giờ, WMI, service và shortcut bị sửa. Registry được sao lưu trước khi đổi.",
        },
        {
          icon: "devices",
          title: "Kiểm kê thiết bị",
          body: "USB, HID, Bluetooth, MTP và thẻ nhớ. Tin cậy ghi theo VID/PID/serial, không theo ký tự ổ.",
        },
        {
          icon: "shield",
          title: "Chính sách bảo vệ",
          body: "Chặn AutoRun và autorun.inf, chặn Windows Script Host, khoá ghi ổ rời, chặn chạy tệp từ USB.",
        },
        {
          icon: "drive",
          title: "Sửa ổ thận trọng",
          body: "Chẩn đoán, đọc thử, xem trước và sao lưu, chkdsk có xác nhận. Mọi thao tác ghi đều từ chối ổ hệ thống.",
        },
      ],
    },
    registry: {
      eyebrow: "Bảo vệ Registry",
      title: "Registry bị sửa cũng là thiệt hại.",
      lead: "Mã độc đổi khoá Explorer để tệp vẫn ẩn, khoá Folder Options và Task Manager, hoặc trỏ lệnh mở thư mục sang payload. ShieldGate kiểm tra, sao lưu rồi mới sửa, và đọc lại để xác nhận.",
      columns: [
        {
          title: "Kiểm tra",
          items: [
            "Lệnh mở thư mục và DelegateExecute của Explorer",
            "Liên kết .exe, menu chuột phải, thiết lập hiện tệp ẩn",
            "Hidden, ShowSuperHidden, HideFileExt so với chính máy này",
            "Policy khoá Task Manager, regedit, Folder Options ở cả HKCU và HKLM",
          ],
        },
        {
          title: "Sửa",
          items: [
            "reg export bản sao lưu trước mỗi lần ghi",
            "Ghi xong đọc lại; giá trị không dính bị báo thất bại, không tính là đã sửa",
            "Chính sách ShieldGate đặt được giữ nguyên: bị chương trình khác đổi sẽ khôi phục và ghi log",
            "Khôi phục cờ hiển thị của Explorer bằng một nút, không cần mở regedit",
          ],
        },
      ],
      note: "Chính sách do bạn hoặc quản trị viên đặt được xem là gợi ý, không phải thiệt hại. ShieldGate không sửa những gì bạn không xác nhận.",
      link: "Đọc thêm trong hướng dẫn",
    },
    how: {
      eyebrow: "Cách hoạt động",
      title: "Ba bước, không cấu hình.",
      lead: "Cắm ổ, xem danh sách, quyết định. Mọi thứ chạy cục bộ trên máy.",
      steps: [
        {
          title: "Cắm ổ và quét",
          body: "ShieldGate đọc cấu trúc tệp, marker thư mục, tên và hash. Payload bị đổi tên vẫn khớp.",
        },
        {
          title: "Xem trước khi xử lý",
          body: "Từng mục có lý do và điểm rủi ro. Bỏ chọn những gì bạn muốn giữ; không tệp nào bị xoá tự động.",
        },
        {
          title: "Cách ly và sửa máy",
          body: "Dọn payload, khôi phục tên tài liệu, đưa dữ liệu ra khỏi thư mục ẩn, rồi xử lý những gì mã độc đã ghi vào Windows.",
        },
      ],
      image: {
        src: "/screenshots/drive-repair.png",
        alt: "Trang Sửa ổ của ShieldGate với chẩn đoán, sao lưu và chkdsk",
        caption: "Sửa ổ: chẩn đoán trước, sao lưu sau, chkdsk cần xác nhận.",
      },
    },
    shots: {
      eyebrow: "Ảnh chụp",
      title: "Bên trong ứng dụng.",
      lead: "Giao diện WinForms tự vẽ, không designer, hiển thị đúng ở 100% và 200% DPI.",
      items: [
        {
          src: "/screenshots/overview.png",
          alt: "Trang Tổng quan của ShieldGate",
          title: "Tổng quan",
          caption: "Trạng thái bảo vệ, lần kiểm tra gần nhất và vùng cách ly.",
        },
        {
          src: "/screenshots/protect.png",
          alt: "Trang Bảo vệ của ShieldGate với các công tắc chính sách",
          title: "Bảo vệ",
          caption: "Từng công tắc một, kèm mô tả tác dụng và cảnh báo khi cần quyền quản trị.",
        },
        {
          src: "/screenshots/devices.png",
          alt: "Trang Thiết bị của ShieldGate với VID/PID và dòng thời gian",
          title: "Thiết bị",
          caption: "VID/PID/serial, đánh dấu tin cậy và dòng thời gian sự kiện.",
        },
        {
          src: "/screenshots/drive-repair.png",
          alt: "Trang Sửa ổ của ShieldGate",
          title: "Sửa ổ",
          caption: "Chẩn đoán, đọc thử, sao lưu và chkdsk với bước xác nhận.",
        },
      ],
      hint: "Bấm vào ảnh để xem lớn.",
    },
    detection: {
      eyebrow: "Phát hiện",
      title: "Đọc cấu trúc, không chỉ đọc tên.",
      lead: "Đổi tên payload không qua mặt được bộ quét. Luật và trọng số nằm trong rules.json, cập nhật được mà không cần build lại.",
      columns: [
        {
          title: "Trên ổ rời",
          items: [
            "Shortcut trỏ vào thư mục ẩn, gốc ổ hoặc payload",
            "autorun.inf đọc theo shellexecute và shell\\…\\command",
            "Thư mục không tên, thư mục giả, desktop.ini mang CLSID hệ thống",
            "Tệp .dat/.ini/.db mang header PE",
            "Tên hai đuôi, ký tự RLO, script ở gốc ổ",
            ".url/.scf rò NTLM, alternate data streams",
          ],
        },
        {
          title: "Trên máy",
          items: [
            "Run/RunOnce, Winlogon, AppInit_DLLs, MountPoints2",
            "Tác vụ hẹn giờ ẩn và WMI event subscription",
            "Service hoặc driver trỏ vào thư mục người dùng",
            "Tên tiến trình hệ thống chạy sai đường dẫn",
            "Khoá Explorer bị sửa",
            "Macro Office chỉ gắn cờ, không tự cách ly",
          ],
        },
      ],
      note: "Ngưỡng điểm lấy từ rules.json. Mục chỉ gắn cờ được gom riêng để không lẫn với mối nguy thật.",
    },
    privacy: {
      eyebrow: "Riêng tư",
      title: "Không tài khoản. Không telemetry.",
      body: "Toàn bộ dữ liệu nằm trong thư mục dữ liệu trên máy, giới hạn cho Administrators và SYSTEM khi bảo vệ bật. VirusTotal là tính năng mạng duy nhất: mặc định tắt, chỉ gửi SHA-256 khi bạn tự chạy --vt.",
      bullets: [
        "Không gửi tệp, đường dẫn, tên máy hay lịch sử",
        "Khoá VirusTotal mã hoá bằng DPAPI theo tài khoản Windows",
        "BadUSB chỉ đếm thời điểm gõ, không đọc mã phím",
        "Gỡ cài đặt xoá khoá; vùng cách ly giữ lại nếu bạn chọn",
      ],
      cta: "Đọc chính sách riêng tư",
    },
    faq: {
      eyebrow: "Câu hỏi",
      title: "Câu hỏi thường gặp",
      items: [
        {
          q: "ShieldGate có phải antivirus không?",
          a: "Không. ShieldGate xử lý thiết bị ngoại vi và hậu quả của mã độc lây qua chúng. Nó không quét toàn ổ hệ thống và không thay thế Microsoft Defender.",
        },
        {
          q: "Có cần cài đặt hay quyền quản trị không?",
          a: "Tải .exe và chạy. Quét, xem thiết bị và chẩn đoán ổ chạy được bằng quyền thường. Bảo vệ nền, khoá ghi và sửa registry cần quyền quản trị qua UAC.",
        },
        {
          q: "Tệp bị cách ly có lấy lại được không?",
          a: "Có. Mỗi tệp nằm trong vùng cách ly kèm manifest và khôi phục được từ trang Tổng quan. Không tệp nào bị xoá mà không có bước xác nhận.",
        },
        {
          q: "Dữ liệu có được gửi đi đâu không?",
          a: "Mặc định không. Không telemetry, không kiểm tra cập nhật. VirusTotal mặc định tắt và chỉ nhận SHA-256 khi bạn tự chạy --vt.",
        },
        {
          q: "Có chạy trên Windows 7 không?",
          a: "Có. Bản build dùng .NET Framework 4.0 và chạy trên Windows 7 trở lên, cả x86 và x64.",
        },
        {
          q: "Vì sao Windows SmartScreen cảnh báo?",
          a: "Bản phát hành hiện chưa ký số. Đối chiếu SHA-256 trong ghi chú phát hành trước khi chạy. Chính sách ký nằm trong CODE_SIGNING.md.",
        },
        {
          q: "ShieldGate sửa Registry những gì?",
          a: "Lệnh mở thư mục và DelegateExecute của Explorer, liên kết .exe, thiết lập hiện tệp ẩn, và các policy khoá Task Manager, regedit, Folder Options. Mỗi lần sửa đều reg export trước rồi đọc lại để xác nhận.",
        },
        {
          q: "Có chặn được BadUSB không?",
          a: "Không. ShieldGate chỉ cảnh báo theo heuristic: bàn phím mới chưa tin cậy gõ quá nhanh rồi mở shell từ Explorer. Nó không tắt thiết bị và không đọc nội dung gõ.",
        },
      ],
    },
    cta: {
      title: "Một tệp .exe. Không installer.",
      body: "Tải về, chạy, chọn thư mục dữ liệu. Bản 3.3.1 dành cho Windows 7 trở lên, cả x86 và x64.",
      primary: "Tải ShieldGate 3.3.1",
      secondary: "Đọc hướng dẫn",
    },
  },
  downloadPage: {
    meta: {
      title: "Tải xuống",
      description:
        "Tải ShieldGate 3.3.1: một tệp .exe 694 KB cho Windows 7 trở lên. Không cần cài đặt, không telemetry.",
    },
    eyebrow: "Tải xuống",
    title: "Tải ShieldGate",
    lead: "Bản 3.3.1 cho Windows 7 trở lên. Một tệp .exe, không cần cài đặt.",
    primary: "Tải ShieldGate.exe",
    secondary: "Tất cả bản phát hành",
    unsignedNote:
      "Bản phát hành chưa ký số. Đối chiếu SHA-256 trong ghi chú phát hành trước khi chạy.",
    facts: {
      version: "3.3.1",
      released: "28/11/2026",
      size: "694 KB",
      platform: "Windows 7+ · x86/x64",
      license: "MIT",
    },
    factsLabels: {
      version: "Phiên bản",
      released: "Phát hành",
      size: "Kích thước",
      platform: "Nền tảng",
      license: "Giấy phép",
    },
    requirements: {
      title: "Yêu cầu",
      items: [
        "Windows 7 trở lên, x86 hoặc x64.",
        ".NET Framework 4.0. Windows 8 trở lên đã có sẵn.",
        "Khoảng 1 MB cho chương trình; vùng cách ly và bản sao lưu tính riêng.",
        "Không cần Internet, tài khoản hay driver.",
      ],
    },
    steps: {
      title: "Chạy lần đầu",
      items: [
        {
          title: "Tải và mở ShieldGate.exe",
          body: "Không cần quyền quản trị để quét, xem thiết bị hay chẩn đoán ổ.",
        },
        {
          title: "Chọn thư mục dữ liệu và ngôn ngữ",
          body: "Mặc định C:\\ProgramData\\ShieldGate, hoặc %LOCALAPPDATA% nếu không ghi được.",
        },
        {
          title: "Quét ổ trong USB scan",
          body: "Chọn ổ, xem danh sách, bỏ chọn mục muốn giữ, rồi cách ly.",
        },
        {
          title: "Bật bảo vệ nếu cần",
          body: "Bảo vệ nền và khoá ghi cần quyền quản trị qua UAC. Tắt lại bất cứ lúc nào.",
        },
      ],
    },
    verify: {
      title: "Kiểm tra tệp tải về",
      body: "So sánh mã SHA-256 với giá trị trong ghi chú phát hành trên GitHub.",
      command: "Get-FileHash .\\ShieldGate.exe -Algorithm SHA256",
      note: "Bản phát hành hiện chưa ký số nên SmartScreen có thể cảnh báo. Chính sách ký nằm trong CODE_SIGNING.md; cho đến khi được duyệt, SHA-256 là cách kiểm tra.",
    },
    cli: {
      title: "Dùng từ dòng lệnh",
      body: "Quét đọc, xuất JSON, kiểm tra thiết bị và chẩn đoán ổ mà không mở giao diện.",
      commands: [
        {
          cmd: "ShieldGate.exe --scan E:\\ --json",
          description: "Quét đọc một ổ hoặc thư mục, xuất JSON cho script.",
        },
        {
          cmd: "ShieldGate.exe --devices",
          description: "Liệt kê thiết bị ngoại vi đang kết nối.",
        },
        {
          cmd: "ShieldGate.exe --repair E:\\",
          description: "Chẩn đoán ổ, không ghi.",
        },
        {
          cmd: "ShieldGate.exe --status",
          description: "Xem trạng thái bảo vệ.",
        },
        {
          cmd: "ShieldGate.exe --vt <file>",
          description: "Tra SHA-256 trên VirusTotal khi tính năng đã bật.",
        },
      ],
    },
    help: {
      title: "Sau khi tải",
      body: "Hướng dẫn đầy đủ, mã nguồn và chính sách bảo mật nằm trên GitHub.",
      links: [
        { label: "Hướng dẫn sử dụng", href: "https://github.com/GnasValluk/shieldgate#readme", external: true },
        { label: "Chính sách riêng tư", href: "https://github.com/GnasValluk/shieldgate/blob/main/PRIVACY.md", external: true },
        { label: "Báo lỗi", href: "https://github.com/GnasValluk/shieldgate/issues", external: true },
      ],
    },
  },
  changelogPage: {
    meta: {
      title: "Lịch sử thay đổi",
      description: "Lịch sử phát hành ShieldGate, từ 1.0 tới 3.3.1.",
    },
    eyebrow: "Lịch sử",
    title: "Lịch sử thay đổi",
    lead: "Từng bản phát hành, mới nhất trước. Ghi chú đầy đủ và tệp tải nằm trong mục Releases trên GitHub.",
    entries: [
      {
        version: "3.3.1",
        date: "28/11/2026",
        items: [
          "Bản đầu tiên sau 3.0.1 nên gộp cả 3.1, 3.2 và 3.3: dọn thư mục giả, luật shortcut chặt hơn, bảo vệ registry.",
          "Đổi tab không còn làm lệch trang đã cuộn; mỗi trang tự căn lại và khôi phục vị trí.",
          "Lăn chuột mượt hơn: mỗi nấc khoảng 54 px thay vì nhảy 120 px; mô tả dài không còn bị cắt dòng.",
          "Hộp chọn thư mục đóng bằng một cú nhấp.",
        ],
      },
      {
        version: "3.0.1",
        date: "26/11/2026",
        items: [
          "Sửa lỗi hộp chọn thư mục mở lại ngay sau khi đóng, khiến phải bấm hai lần mới huỷ được.",
          "Thêm mẫu báo lỗi/đề xuất, ghi rõ quy tắc riêng tư và danh sách việc ngoài phạm vi.",
        ],
      },
      {
        version: "3.0",
        date: "26/11/2026",
        items: [
          "GUI không có quyền quản trị vẫn dọn được toàn ổ, còn bảo vệ nền chạy bằng SYSTEM thực hiện.",
          "Pipe chỉ nhận một client nội bộ mỗi lần, kiểm tra PID, đường dẫn tệp chạy, phiên, SID người dùng và SHA-256 với tệp đã cài.",
          "Mặc định tắt; bật bằng --pipe on với quyền quản trị. Quét thư mục vẫn đi theo tệp và ACL.",
        ],
      },
      {
        version: "2.1",
        date: "20/11/2026",
        items: [
          "Sửa vòng lây lại bằng cách đảo thứ tự: dừng tiến trình và dịch vụ, gỡ tác vụ và WMI, rồi mới cách ly.",
          "Tiến trình đang chạy mà tệp nằm cạnh payload đã biết sẽ bị báo và đưa vào hàng đợi cách ly.",
          "Kiểm tra cả dịch vụ và driver; tác vụ ẩn được đọc từ XML.",
          "Dọn cùng một ổ ba lần trong mười phút sẽ cảnh báo và chạy truy tìm nguồn ở chế độ chỉ đọc.",
        ],
      },
      {
        version: "2.0",
        date: "17/11/2026",
        items: [
          "Luật phát hiện chuyển sang rules.json, sửa không cần build lại.",
          "Thêm detector cho tên hai đuôi, ký tự RLO, script gốc ổ, rò rỉ NTLM, alternate data stream và macro Office.",
          "Kiểm kê thiết bị ngoại vi, dòng thời gian sự kiện và trang sửa ổ.",
        ],
      },
      {
        version: "1.0",
        date: "16/11/2026",
        items: [
          "Bản ổn định đầu tiên: quét ổ, mục khởi động, tác vụ hẹn giờ và thư mục người dùng tìm dấu vết virus shortcut, có cách ly và phục hồi.",
          "Bảo vệ registry Explorer: sửa lệnh mở thư mục, liên kết .exe, thiết lập hiện tệp ẩn; mỗi lần sửa đều reg export trước.",
          "Bảo vệ nền quét khi cắm ổ, kiểm tra lại gốc ổ di động mỗi 10 giây và có biểu tượng khay hệ thống.",
        ],
      },
    ],
    footerNote: "Bản phát hành cũ và mã nguồn đầy đủ có trên GitHub.",
  },
  privacyPage: {
    meta: {
      title: "Quyền riêng tư",
      description:
        "ShieldGate không có tài khoản, không telemetry và không tự gửi dữ liệu. Chi tiết những gì được lưu trên máy.",
    },
    eyebrow: "Quyền riêng tư",
    title: "Dữ liệu ở lại trên máy.",
    lead: "ShieldGate là công cụ cục bộ. Không tài khoản, không telemetry, không analytics, không kiểm tra cập nhật.",
    updated: "Cập nhật theo bản 3.3.1",
    summary: {
      title: "Tóm tắt",
      paragraphs: [
        "ShieldGate không kết nối mạng trừ khi bạn bật VirusTotal và tự chạy một lần tra cứu. Không có dữ liệu nào được gửi ngầm.",
        "Mọi thứ ShieldGate ghi đều nằm trong thư mục dữ liệu trên máy: thiết lập, luật phát hiện, tin cậy thiết bị, nhật ký sự kiện, vùng cách ly và bản sao lưu.",
      ],
    },
    data: {
      title: "Dữ liệu nằm trên máy",
      paragraphs: [
        "Thư mục mặc định là C:\\ProgramData\\ShieldGate, hoặc %LOCALAPPDATA%\\ShieldGate khi ProgramData không ghi được. Khi bảo vệ bật, thư mục chỉ Administrators và SYSTEM truy cập được.",
      ],
      tableHead: { file: "Tệp", contents: "Nội dung" },
      table: [
        { file: "settings.txt", contents: "Ngôn ngữ, công tắc, bộ đếm quét, trạng thái VirusTotal và cờ đồng ý." },
        { file: "guard.cfg", contents: "Các lớp bảo vệ bạn đã chọn." },
        { file: "rules.json", contents: "Luật phát hiện và trọng số điểm." },
        { file: "devices.json", contents: "Instance ID, VID/PID, serial và nhãn của thiết bị." },
        { file: "events.tsv", contents: "Thời gian, loại sự kiện, thiết bị hoặc đường dẫn, kết quả." },
        { file: "last_scan.txt", contents: "Kết quả lần kiểm tra máy gần nhất." },
        { file: "log\\shieldgate.log", contents: "Nhật ký hoạt động, xoay vòng ở 5 MB." },
        { file: "quarantine\\", contents: "Tệp bị cách ly và manifest. Hãy coi đây là dữ liệu nhạy cảm." },
        { file: "backup\\, repair\\", contents: "Bản sao cấu hình Windows và marker sao lưu ổ." },
        { file: "vt.key", contents: "Khoá VirusTotal, mã hoá bằng DPAPI cho tài khoản Windows hiện tại." },
      ],
      note: "Nhật ký và dòng thời gian có thể chứa đường dẫn tệp và tên thiết bị, nhưng không bao giờ chứa nội dung tệp.",
    },
    badusb: {
      title: "Đo thời gian gõ (BadUSB)",
      paragraphs: [
        "Khi biểu tượng khay chạy và công tắc BadUSB bật, ShieldGate đăng ký Raw Input cho bàn phím và đếm số sự kiện theo từng thiết bị trong các khung 100 ms. Nó chỉ đọc handle thiết bị và thời điểm của message.",
        "ShieldGate không đọc hoặc lưu mã phím, scan code, ký tự, clipboard hay tiêu đề cửa sổ, và không cài keyboard hook. Bộ đếm nằm trong bộ nhớ, tự xoá sau mỗi burst hoặc sau 5 giây không có input.",
        "Để quyết định có cảnh báo, tray còn poll tiến trình mỗi giây: chỉ PID, PID cha, tên image và thời điểm tạo của cmd, powershell, pwsh, wscript, cscript và mshta. Không đọc command line. Cảnh báo tối đa một lần mỗi thiết bị mỗi 10 phút và không tắt thiết bị.",
      ],
    },
    vt: {
      title: "VirusTotal",
      paragraphs: [
        "VirusTotal mặc định tắt. Nó chỉ hoạt động khi bạn bật trong trang Bảo vệ, đồng ý một lần, lưu khoá API và tự chạy ShieldGate.exe --vt <tệp>.",
        "ShieldGate không tải tệp lên và không dùng kết quả VirusTotal để tự cách ly. Mọi tra cứu đều do bạn chủ động.",
      ],
      sentTitle: "Được gửi",
      sent: [
        "SHA-256 của đúng tệp đó, nằm trong URL của yêu cầu.",
        "Khoá API trong header x-apikey.",
      ],
      notSentTitle: "Không được gửi",
      notSent: [
        "Tên tệp, đường dẫn, kích thước hay nội dung.",
        "Tên máy, tên người dùng, thông tin thiết bị hoặc lịch sử quét.",
      ],
    },
    choices: {
      title: "Lựa chọn của bạn",
      items: [
        "Không bật VirusTotal nếu bạn không muốn bất kỳ yêu cầu mạng nào.",
        "Xoá khoá API khi không cần tra cứu nữa.",
        "--uninstall giữ vùng cách ly và bản sao lưu ổ; --purge-data xoá cả hai. vt.key luôn bị xoá.",
        "Dòng thời gian có thể xuất ra CSV hoặc HTML; các tệp đó nằm trên máy bạn.",
      ],
    },
    pipe: {
      title: "Named pipe (tắt mặc định)",
      paragraphs: [
        "Khi pipe.enabled=1, tiến trình nền mở pipe cục bộ \\\\.\\pipe\\ShieldGate.Engine.v1 cho GUI. Message là JSON trong bộ nhớ, có thể chứa ký tự ổ, mã plan/job, số lượng mục và đường dẫn tương đối của mục quét; không chứa nội dung tệp.",
        "Pipe từ chối client từ xa và ẩn danh, chỉ nhận đúng tệp GUI đã ghim bằng đường dẫn và SHA-256. Plan hết hạn sau 120 giây hoặc khi client ngắt kết nối.",
      ],
    },
    contact: {
      title: "Liên hệ",
      body: "Câu hỏi về lỗi hoặc quyền riêng tư: mở issue trên GitHub.",
      linkLabel: "Mở GitHub Issues",
    },
  },
  footer: {
    tagline: "Bảo vệ thiết bị ngoại vi trên Windows. Cục bộ, mã nguồn mở, miễn phí.",
    columns: [
      {
        title: "Sản phẩm",
        links: [
          { label: "Tải xuống", href: "/download" },
          { label: "Lịch sử thay đổi", href: "/changelog" },
          { label: "Quyền riêng tư", href: "/privacy" },
          { label: "Chính sách ký số", href: "https://github.com/GnasValluk/shieldgate/blob/main/CODE_SIGNING.md", external: true },
        ],
      },
      {
        title: "Tài nguyên",
        links: [
          { label: "GitHub", href: "https://github.com/GnasValluk/shieldgate", external: true },
          { label: "Issues", href: "https://github.com/GnasValluk/shieldgate/issues", external: true },
          { label: "Releases", href: "https://github.com/GnasValluk/shieldgate/releases", external: true },
          { label: "Hướng dẫn", href: "https://github.com/GnasValluk/shieldgate#readme", external: true },
          { label: "Dòng lệnh", href: "https://github.com/GnasValluk/shieldgate#command-line", external: true },
        ],
      },
      {
        title: "Pháp lý",
        links: [
          { label: "Giấy phép MIT", href: "https://github.com/GnasValluk/shieldgate/blob/main/LICENSE", external: true },
          { label: "PRIVACY.md", href: "https://github.com/GnasValluk/shieldgate/blob/main/PRIVACY.md", external: true },
          { label: "Mã nguồn", href: "https://github.com/GnasValluk/shieldgate", external: true },
        ],
      },
    ],
    copyright: "© 2026 GnasValluk. ShieldGate phát hành theo giấy phép MIT.",
    disclaimer:
      "Không liên kết với Microsoft. Windows là thương hiệu của Microsoft Corporation.",
  },
  notFound: {
    title: "Trang này không tồn tại.",
    body: "Đường dẫn sai hoặc trang đã được chuyển đi.",
    cta: "Về trang chủ",
  },
};
