/**
 * ============================================================================
 * 《駕照別忘光！》核心資料結構與互動程式 (script.js)
 *
 * 【官方題庫與交通法規來源】
 * 1. 交通部公路局 115 年《機車駕照筆試題庫》（全部 804 題）
 * 2. 交通部公路局《機車情境式題目》與《機車危險感知影片選擇題》
 * 3. 交通部公路局 115 年《新版汽車筆試題庫》（115.5.29 公告）
 * 4. 交通部公路局《汽車危險感知影片選擇題》（115.06.05）
 * 5. 中華民國交通部《道路交通標誌標線號誌設置規則》與《道路交通安全規則》
 * ============================================================================
 */

/* ============================================================================
   一、三大交通圖鑑資料庫（標誌、標線、號誌）
   ============================================================================ */

const SIGNS_CATALOG = [
  {
    id: "sign_fork_road",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "岔路標誌（十字交叉）",
    meaning: "警告車輛駕駛人前方為十字交岔路口，應減速慢行並注意橫向來車。",
    usage: "設於視線不良或無號誌之交岔路口前，提醒駕駛人提前降速並確認路權順序。",
    lawRef: "設置規則第 24 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>
      <path d="M50 34 V74 M32 54 H68" stroke="#111827" stroke-width="8" stroke-linecap="square"/>
    </svg>`
  },
  {
    id: "sign_winding",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "連續彎路標誌",
    meaning: "警告車輛駕駛人前方有連續彎道，應減速慢行並靠右行駛。",
    usage: "常見於山區或丘陵道路連續彎道前，進入彎道前應完成減速，嚴禁跨越雙黃線超車。",
    lawRef: "設置規則第 20 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>
      <path d="M54 76 L54 64 L41 55 L58 45 L46 34" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="46,24 38,37 54,37" fill="#111827"/>
    </svg>`
  },
  {
    id: "sign_narrow_road",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "路幅漸縮標誌（雙側縮減）",
    meaning: "警告車輛駕駛人前方道路寬度縮減，應減速慢行並注意會車安全。",
    usage: "設於雙向車道寬度變窄或車道數減少路段前，避免併行搶道。",
    lawRef: "設置規則第 33 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>
      <path d="M36 76 V58 L43 46 V32 M64 76 V58 L57 46 V32" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: "sign_pedestrian",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "當心行人標誌",
    meaning: "警告車輛駕駛人前方有行人穿越道或行人頻繁活動，應減速慢行並隨時準備停讓。",
    usage: "設於行人穿越道前或行人較多路段，遇有行人穿越時必須暫停禮讓。",
    lawRef: "設置規則第 44 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>
      <circle cx="50" cy="40" r="5.5" fill="#111827"/>
      <path d="M50 46 L50 63 M39 53 L61 53 M50 63 L41 76 M50 63 L59 76" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "sign_children",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "當心兒童標誌",
    meaning: "用以促使車輛駕駛人減速慢行，特別注意學童及兒童通行安全。",
    usage: "設於小學、幼兒園、兒童遊樂場等學童經常出入處所附近道路。",
    lawRef: "設置規則第 45 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>
      <circle cx="42" cy="43" r="5" fill="#111827"/>
      <circle cx="58" cy="48" r="4.5" fill="#111827"/>
      <path d="M42 49 L42 65 M34 55 L58 57 M42 65 L36 76 M42 65 L48 76 M58 53 L58 66 M58 66 L53 76 M58 66 L63 76" stroke="#111827" stroke-width="3.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "sign_road_work",
    vehicles: ["scooter", "car"],
    category: "warning",
    categoryName: "警告標誌",
    name: "道路施工標誌（橙底警告）",
    meaning: "警告車輛駕駛人前方道路正在施工，應減速慢行並依現場指引改道或小心通過。",
    usage: "施工期間臨時設置於工區前方，提醒駕駛人注意路面開挖、機具與施工人員。",
    lawRef: "設置規則第 54 條（施工標誌採用橙底黑邊黑色圖案）",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="50,10 92,85 8,85" fill="#F97316" stroke="#111827" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="46" cy="41" r="5" fill="#111827"/>
      <path d="M46 47 L42 62 L35 75 M42 62 L51 75 M45 52 L58 58 L66 74" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
      <polygon points="58,76 68,64 76,76" fill="#111827"/>
    </svg>`
  },
  {
    id: "sign_stop",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（遵行）",
    name: "停車再開標誌",
    meaning: "告示車輛駕駛人行至交岔路口前必須「完全停止」（車輪靜止），確認幹線道無來車且安全後，方得再開。",
    usage: "全台唯一八角形標誌！設於支線道與幹線道交會口，僅減速滑行而未完全停下即屬違規。",
    lawRef: "設置規則第 58 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30" fill="#DC2626" stroke="#111827" stroke-width="4"/>
      <text x="50" y="61" text-anchor="middle" fill="#FFFFFF" font-size="32" font-weight="900">停</text>
    </svg>`
  },
  {
    id: "sign_yield",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（遵行）",
    name: "讓路標誌",
    meaning: "告示支線道車輛應減速慢行，禮讓幹線道車輛優先通行。",
    usage: "全台唯一倒三角形標誌！看到此標誌表示你位於支線道，應減速觀察左右幹線道來車並禮讓先行。",
    lawRef: "設置規則第 59 條",
    svg: `<svg viewBox="0 0 100 100">
      <polygon points="8,14 92,14 50,88" fill="#FFFFFF" stroke="#DC2626" stroke-width="9" stroke-linejoin="round"/>
      <text x="50" y="46" text-anchor="middle" fill="#111827" font-size="22" font-weight="900">讓</text>
    </svg>`
  },
  {
    id: "sign_no_entry",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（禁止）",
    name: "禁止進入標誌",
    meaning: "告示任何車輛（含汽車、機車、自行車）均禁止進入該路段。",
    usage: "常見於單行道出口端或特定管制道路入口，誤闖將構成逆向行駛。",
    lawRef: "設置規則第 60 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#DC2626" stroke="#111827" stroke-width="4"/>
      <rect x="18" y="42" width="64" height="16" rx="3" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: "sign_no_left_turn",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（禁止）",
    name: "禁止左轉標誌",
    meaning: "告示車輛行至該交岔路口時禁止向左轉彎。",
    usage: "設於車流量大或易因左轉造成壅塞事故之路口前，欲左轉車輛應依指示改道繞行。",
    lawRef: "設置規則第 62 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#DC2626" stroke-width="9"/>
      <path d="M60 72 L60 44 Q60 34 50 34 L36 34" fill="none" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
      <polygon points="38,25 25,34 38,43" fill="#111827"/>
      <line x1="22" y1="22" x2="78" y2="78" stroke="#DC2626" stroke-width="8"/>
    </svg>`
  },
  {
    id: "sign_two_stage_left",
    vehicles: ["scooter"],
    category: "prohibit",
    categoryName: "禁制標誌（遵行）",
    name: "機慢車兩段左轉標誌",
    meaning: "告示普通重型機車、輕型機車及慢車行經該路口左轉時，應遵照兩段式左轉規定行駛。",
    usage: "看到此藍底圓形標誌時，機車左轉應先靠右行駛至右側待轉區停等，待橫向綠燈亮起後再直行通過。",
    lawRef: "設置規則第 65 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#0284C7" stroke="#111827" stroke-width="4"/>
      <path d="M62 72 L62 35 L32 35" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="32,25 18,35 32,45" fill="#FFFFFF"/>
      <circle cx="62" cy="56" r="6" fill="#FED90F"/>
    </svg>`
  },
  {
    id: "sign_no_parking",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（禁止）",
    name: "禁止停車標誌",
    meaning: "告示車輛禁止在該路段停放車輛，但可以「臨時停車」（停車時間未滿 3 分鐘，保持立即行駛狀態）。",
    usage: "藍底紅邊單斜線為「禁止停車」（對應黃線）；若為雙交叉斜線（✕）則為「禁止臨時停車」（對應紅線）。",
    lawRef: "設置規則第 79 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#0284C7" stroke="#DC2626" stroke-width="10"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="#DC2626" stroke-width="10"/>
    </svg>`
  },
  {
    id: "sign_no_stopping",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（禁止）",
    name: "禁止臨時停車標誌",
    meaning: "告示車輛嚴禁在該路段臨時停車及停車（連上下客或臨停 10 秒都不行）。",
    usage: "藍底紅邊雙交叉斜線（✕），通常與路邊「紅線」配合設置於消防栓、路口 10 公尺內或公車站區。",
    lawRef: "設置規則第 80 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#0284C7" stroke="#DC2626" stroke-width="10"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="#DC2626" stroke-width="9"/>
      <line x1="77" y1="23" x2="23" y2="77" stroke="#DC2626" stroke-width="9"/>
    </svg>`
  },
  {
    id: "sign_max_speed",
    vehicles: ["scooter", "car"],
    category: "prohibit",
    categoryName: "禁制標誌（限制）",
    name: "最高速限標誌（50）",
    meaning: "告示車輛行車時速不得超過標誌所示數字（本圖為每小時 50 公里）。",
    usage: "白底紅邊圓形內標註黑色數字，超過該速率即構成超速違規。",
    lawRef: "設置規則第 76 條",
    svg: `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#DC2626" stroke-width="9"/>
      <text x="50" y="61" text-anchor="middle" fill="#111827" font-size="32" font-weight="900">50</text>
    </svg>`
  },
  {
    id: "sign_one_way",
    vehicles: ["scooter", "car"],
    category: "guide",
    categoryName: "指示標誌",
    name: "單行道指示標誌",
    meaning: "指示該道路僅准車輛依箭頭所指方向單向行駛。",
    usage: "藍底白箭頭方形標誌，設於單行道入口及沿途路口，提醒駕駛人依單一方向前進。",
    lawRef: "設置規則第 96 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="14" y="14" width="72" height="72" rx="10" fill="#0284C7" stroke="#111827" stroke-width="4"/>
      <path d="M50 74 L50 32" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
      <polygon points="50,20 34,38 66,38" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: "sign_crosswalk_guide",
    vehicles: ["scooter", "car"],
    category: "guide",
    categoryName: "指示標誌",
    name: "行人穿越道指示標誌",
    meaning: "指示前方設有行人穿越道（斑馬線），提醒用路人注意行人穿越位置。",
    usage: "藍底方形內嵌白色三角形與行人圖案，設於行人穿越道兩側。",
    lawRef: "設置規則第 98 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="12" y="12" width="76" height="76" rx="10" fill="#0284C7" stroke="#111827" stroke-width="4"/>
      <polygon points="50,20 82,76 18,76" fill="#FFFFFF"/>
      <circle cx="50" cy="40" r="4.5" fill="#111827"/>
      <path d="M50 45 L50 58 M42 50 L58 50 M50 58 L44 68 M50 58 L56 68" stroke="#111827" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "sign_parking_area",
    vehicles: ["scooter", "car"],
    category: "guide",
    categoryName: "指示標誌",
    name: "停車場指示標誌",
    meaning: "指示附近設有公眾停車場，供駕駛人依箭頭方向前往停放車輛。",
    usage: "藍底白色「P」字方形標誌，常見於商圈、車站及觀光區周邊道路。",
    lawRef: "設置規則第 102 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="14" y="14" width="72" height="72" rx="10" fill="#0284C7" stroke="#111827" stroke-width="4"/>
      <text x="50" y="68" text-anchor="middle" fill="#FFFFFF" font-size="52" font-weight="900">P</text>
    </svg>`
  },
  {
    id: "sign_provincial_hwy",
    vehicles: ["scooter", "car"],
    category: "guide",
    categoryName: "指示標誌（路線編號）",
    name: "省道編號標誌（盾牌形）",
    meaning: "指示該道路為省道公路及其路線編號（如台 1 線）。",
    usage: "藍底白邊白字盾牌形為一般省道；紅底白邊白字盾牌形則為「省道快速公路」（如台 61 線、台 74 線）。",
    lawRef: "設置規則第 89 條",
    svg: `<svg viewBox="0 0 100 100">
      <path d="M22 16 H78 V52 Q78 78 50 88 Q22 78 22 52 Z" fill="#0284C7" stroke="#111827" stroke-width="4"/>
      <text x="50" y="58" text-anchor="middle" fill="#FFFFFF" font-size="34" font-weight="900">1</text>
    </svg>`
  },
  {
    id: "sign_aux_time",
    vehicles: ["scooter", "car"],
    category: "auxiliary",
    categoryName: "輔助標誌",
    name: "管制時間輔助標誌",
    meaning: "附設於禁制標誌（如禁止左轉、禁止停車）下方，說明該管制僅在標示之特定時段生效。",
    usage: "白底黑邊黑字長方形附牌，非管制時段內車輛即可依一般規定通行或停放。",
    lawRef: "設置規則第 128 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="10" y="28" width="80" height="44" rx="6" fill="#FFFFFF" stroke="#111827" stroke-width="4"/>
      <text x="50" y="48" text-anchor="middle" fill="#111827" font-size="13" font-weight="900">07:00-09:00</text>
      <text x="50" y="64" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="900">例假日除外</text>
    </svg>`
  },
  {
    id: "sign_aux_distance",
    vehicles: ["scooter", "car"],
    category: "auxiliary",
    categoryName: "輔助標誌",
    name: "前方距離輔助標誌",
    meaning: "附設於警告或指示標誌下方，告示駕駛人距離前方危險路段或設施還有多少公尺。",
    usage: "幫助駕駛人預估減速距離（例如配合「道路施工」或「當心行人」標誌使用）。",
    lawRef: "設置規則第 127 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="14" y="30" width="72" height="40" rx="6" fill="#FFFFFF" stroke="#111827" stroke-width="4"/>
      <text x="50" y="56" text-anchor="middle" fill="#111827" font-size="20" font-weight="900">前方 200M</text>
    </svg>`
  },
  {
    id: "sign_aux_tow",
    vehicles: ["scooter", "car"],
    category: "auxiliary",
    categoryName: "輔助標誌",
    name: "違規停車拖吊輔助標誌",
    meaning: "附設於禁止停車或禁止臨時停車標誌下方，警告違規停放車輛將依法拖吊移置。",
    usage: "提醒駕駛人切勿心存僥倖違規停車，以免遭開單並拖吊。",
    lawRef: "設置規則第 129 條",
    svg: `<svg viewBox="0 0 100 100">
      <rect x="12" y="28" width="76" height="44" rx="6" fill="#FFFFFF" stroke="#111827" stroke-width="4"/>
      <text x="50" y="48" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="900">違規停車</text>
      <text x="50" y="65" text-anchor="middle" fill="#111827" font-size="14" font-weight="900">依法拖吊</text>
    </svg>`
  }
];

const MARKINGS_CATALOG = [
  {
    id: "mark_double_yellow",
    category: "longitudinal",
    name: "雙黃實線（分向限制線）",
    meaning: "用以劃分路面成雙向車道，禁止車輛跨越行駛，並不得迴轉。",
    rule: "黃色標線代表「分隔對向車流」。看到兩條平行黃實線，任何方向車輛均不得跨越駛入來車道超車或迴轉。",
    lawRef: "設置規則第 165 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <line x1="0" y1="56" x2="280" y2="56" stroke="#FED90F" stroke-width="4.5"/>
      <line x1="0" y1="64" x2="280" y2="64" stroke="#FED90F" stroke-width="4.5"/>
      <text x="140" y="32" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="bold">← 對向來車道</text>
      <text x="140" y="96" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="bold">本向行車道 →</text>
    </svg>`
  },
  {
    id: "mark_single_yellow_dash",
    category: "longitudinal",
    name: "黃色虛線（行車分向線）",
    meaning: "用以劃分對向車道，在確認對向無來車且視距良好安全時，准許暫時跨越超車或迴轉。",
    rule: "同樣是黃線（分隔對向車流），但虛線代表「在安全條件下允許跨越超車」，超車後應立即駛回原車道。",
    lawRef: "設置規則第 164 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <line x1="10" y1="60" x2="270" y2="60" stroke="#FED90F" stroke-width="5.5" stroke-dasharray="24 18"/>
      <text x="140" y="34" text-anchor="middle" fill="#FEF08A" font-size="13" font-weight="bold">安全時可暫時跨越超車</text>
    </svg>`
  },
  {
    id: "mark_double_white",
    category: "longitudinal",
    name: "雙白實線（禁止變換車道線）",
    meaning: "用以分隔「同向」車道，兩側車輛均「禁止變換車道」。",
    rule: "白色標線代表「分隔同向車流」！雙白實線常見於路口停止線前、隧道內或高架匝道口，壓線變換車道即屬違規。",
    lawRef: "設置規則第 167 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <line x1="0" y1="56" x2="280" y2="56" stroke="#FFFFFF" stroke-width="4.5"/>
      <line x1="0" y1="64" x2="280" y2="64" stroke="#FFFFFF" stroke-width="4.5"/>
      <text x="140" y="32" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="bold">同向內側車道 →</text>
      <text x="140" y="96" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="bold">同向外側車道 →</text>
    </svg>`
  },
  {
    id: "mark_single_white_solid_dash",
    category: "longitudinal",
    name: "單白實線 vs 白色虛線（同向車道線）",
    meaning: "白色虛線分隔同向車道，安全時可變換車道；單白實線分隔快慢車道或車道邊線，無必要不得任意跨越。",
    rule: "口訣：看顏色分「對向(黃) / 同向(白)」，看線型分「能跨(虛) / 不能跨(實)」。",
    lawRef: "設置規則第 166、167 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <line x1="10" y1="42" x2="270" y2="42" stroke="#FFFFFF" stroke-width="4.5" stroke-dasharray="20 16"/>
      <line x1="0" y1="82" x2="280" y2="82" stroke="#FFFFFF" stroke-width="4.5"/>
      <text x="140" y="26" text-anchor="middle" fill="#BAE6FD" font-size="12" font-weight="bold">白色虛線：同向可變換車道</text>
      <text x="140" y="106" text-anchor="middle" fill="#FEF08A" font-size="12" font-weight="bold">單白實線：不得任意跨越</text>
    </svg>`
  },
  {
    id: "mark_stop_line",
    category: "transverse",
    name: "停止線（白色橫向粗實線）",
    meaning: "指示車輛在紅燈、閃光紅燈或「停車再開」時，前懸不得超越之停止位置。",
    rule: "停等紅燈時前輪壓過或超越停止線即屬「不遵守標線指示」；車身超越停止線妨害人車通行則視同闖紅燈。",
    lawRef: "設置規則第 170 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <rect x="115" y="10" width="12" height="100" fill="#FFFFFF"/>
      <rect x="32" y="40" width="68" height="38" rx="9" fill="#FF7EB6" stroke="#111827" stroke-width="3"/>
      <text x="66" y="64" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">停在此線前</text>
      <text x="198" y="64" text-anchor="middle" fill="#FED90F" font-size="13" font-weight="900">← 停止線</text>
    </svg>`
  },
  {
    id: "mark_crosswalk",
    category: "transverse",
    name: "枕木紋行人穿越道線（斑馬線）",
    meaning: "設於交岔路口供行人穿越道路之標線，行人擁有優先通行權。",
    rule: "汽車與機車行近行人穿越道遇有行人穿越時，無論有無號誌均應暫停讓行人先行（保持至少 3 公尺距離）。",
    lawRef: "設置規則第 185 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <g fill="#FFFFFF" stroke="#111827" stroke-width="2">
        <rect x="85" y="14" width="16" height="92" rx="2"/>
        <rect x="115" y="14" width="16" height="92" rx="2"/>
        <rect x="145" y="14" width="16" height="92" rx="2"/>
        <rect x="175" y="14" width="16" height="92" rx="2"/>
      </g>
    </svg>`
  },
  {
    id: "mark_guide_line",
    category: "special",
    name: "路口行車導引線（白色虛線轉彎延伸線）",
    meaning: "設於大型或斜交路口內，以白色虛線引導轉彎車輛沿正確弧線軌跡駛入銜接車道，防止切西瓜跨越對向。",
    rule: "導引線是「轉彎軌跡輔助線」，並非停止線！在左轉綠燈未亮時，車頭仍須停在原本的白色粗實線「停止線」後方。",
    lawRef: "設置規則第 175 條（汽車題庫 #580、機車題庫 #589）",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <rect x="140" y="75" width="75" height="6" fill="#FFFFFF"/>
      <path d="M175 75 Q172 38 95 36" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10 8"/>
      <polygon points="86,36 100,29 100,43" fill="#FED90F"/>
      <text x="195" y="25" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="bold">白色虛線導引軌跡</text>
    </svg>`
  },
  {
    id: "mark_red_yellow_curb",
    category: "special",
    name: "路邊紅線 vs 黃線（禁止停車標線）",
    meaning: "紅實線為「禁止臨時停車線」（全天 24 小時連臨停都不行）；黃實線為「禁止停車線」（每日 07:00–20:00 禁止停車，但可未滿 3 分鐘臨停）。",
    rule: "紅線全天禁止臨時停車及停車；黃線白天可臨停（未滿 3 分鐘且保持立即行駛狀態），夜間 8 點至隔早 7 點可停車。",
    lawRef: "設置規則第 168、169 條",
    svg: `<svg viewBox="0 0 280 120">
      <rect width="280" height="120" fill="#334155"/>
      <rect x="0" y="0" width="280" height="22" fill="#E2E8F0"/>
      <rect x="0" y="22" width="135" height="8" fill="#EF4444"/>
      <rect x="145" y="22" width="135" height="8" fill="#FED90F"/>
      <text x="68" y="65" text-anchor="middle" fill="#FCA5A5" font-size="13" font-weight="900">紅線：禁臨停</text>
      <text x="212" y="65" text-anchor="middle" fill="#FEF08A" font-size="13" font-weight="900">黃線：禁停車</text>
    </svg>`
  }
];

const SIGNALS_CATALOG = [
  {
    id: "sig_green",
    simKey: "green",
    name: "圓形綠燈",
    meaning: "表示准許車輛直行或左、右轉彎。但轉彎車輛應讓直行車及行人優先通行。",
    rule: "注意！「圓形綠燈」並未給予轉彎車絕對路權，左轉或右轉時仍須禮讓對向直行車與斑馬線行人。",
    lawRef: "設置規則第 206 條第 1 款",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="12" y="6" width="46" height="98" rx="12" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="26" r="11" fill="#334155"/>
      <circle cx="35" cy="55" r="11" fill="#334155"/>
      <circle cx="35" cy="84" r="12" fill="#22C55E"/>
    </svg>`
  },
  {
    id: "sig_yellow",
    simKey: "yellow",
    name: "圓形黃燈",
    meaning: "用以警告車輛駕駛人紅色燈號即將顯示，屆時將失去通行路權。",
    rule: "黃燈亮起時，尚未越過停止線之車輛「應減速煞車停於停止線前」；已越過停止線進入路口者，應迅速通過路口。",
    lawRef: "設置規則第 206 條第 2 款",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="12" y="6" width="46" height="98" rx="12" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="26" r="11" fill="#334155"/>
      <circle cx="35" cy="55" r="12" fill="#FED90F"/>
      <circle cx="35" cy="84" r="11" fill="#334155"/>
    </svg>`
  },
  {
    id: "sig_red",
    simKey: "red",
    name: "圓形紅燈",
    meaning: "表示車輛禁止通行，不得超越停止線或進入路口。",
    rule: "在台灣，圓形紅燈亮起時「紅燈右轉同樣屬於闖紅燈違規」（除非另有右轉箭頭綠燈亮起）！",
    lawRef: "設置規則第 206 條第 3 款",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="12" y="6" width="46" height="98" rx="12" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="26" r="12" fill="#EF4444"/>
      <circle cx="35" cy="55" r="11" fill="#334155"/>
      <circle cx="35" cy="84" r="11" fill="#334155"/>
    </svg>`
  },
  {
    id: "sig_arrow_green",
    simKey: "arrow_left",
    name: "4～5 燈箭頭綠燈（多時相號誌）",
    meaning: "表示僅准許車輛依箭頭所指之方向行駛（例如僅亮直行箭頭綠燈時，不可左轉或右轉）。",
    rule: "當 4 燈或 5 燈號誌僅亮「直行箭頭綠燈」而「左轉箭頭尚未亮起」時，左轉車輛必須停在停止線後方等待，不可搶先左轉。",
    lawRef: "設置規則第 206 條第 4 款",
    svg: `<svg viewBox="0 0 110 70">
      <rect x="4" y="14" width="102" height="42" rx="10" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="22" cy="35" r="8" fill="#334155"/>
      <circle cx="43" cy="35" r="8" fill="#334155"/>
      <circle cx="64" cy="35" r="9" fill="#14532D"/>
      <path d="M69 35 H59 M63 31 L58 35 L63 39" fill="none" stroke="#22C55E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="86" cy="35" r="9" fill="#14532D"/>
      <path d="M86 40 V30 M82 34 L86 29 L90 34" fill="none" stroke="#22C55E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: "sig_flash_red",
    simKey: "flash_red",
    name: "閃光紅燈",
    meaning: "表示「停車再開」，車輛應減速接近，先停止於交岔路口前，讓幹線道車優先通行後認為安全時，方得續行。",
    rule: "閃光紅燈設於「支線道」，效力等同於八角形「停」標誌，車輪必須完全靜止後再起步。",
    lawRef: "設置規則第 211 條第 1 款",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="14" y="22" width="42" height="66" rx="12" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="55" r="15" fill="#EF4444" class="blink-red"/>
    </svg>`
  },
  {
    id: "sig_flash_yellow",
    simKey: "flash_yellow",
    name: "閃光黃燈",
    meaning: "表示「警告」，車輛應減速接近，注意安全，小心通過。",
    rule: "閃光黃燈設於「幹線道」，雖擁有優先於閃光紅燈支線道的路權，仍須減速防禦駕駛。",
    lawRef: "設置規則第 211 條第 2 款",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="14" y="22" width="42" height="66" rx="12" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="55" r="15" fill="#FED90F" class="blink-yellow"/>
    </svg>`
  },
  {
    id: "sig_pedestrian",
    simKey: "green",
    name: "行人專用號誌（小綠人／小紅人）",
    meaning: "「行走行人（綠燈）」准許行人快速穿越；「綠燈閃爍」警告尚未進入道路者禁止跨入；「站立行人（紅燈）」禁止行人穿越。",
    rule: "綠燈倒數閃爍時，已在斑馬線上的行人應加快腳步通過；尚未踏出人行道者應停下等待下一輪綠燈。",
    lawRef: "設置規則第 207 條",
    svg: `<svg viewBox="0 0 70 110">
      <rect x="12" y="6" width="46" height="98" rx="10" fill="#0F172A" stroke="#FED90F" stroke-width="3"/>
      <circle cx="35" cy="24" r="4" fill="#EF4444"/>
      <rect x="31" y="29" width="8" height="14" rx="2" fill="#EF4444"/>
      <circle cx="35" cy="64" r="4.5" fill="#22C55E"/>
      <path d="M35 69 L35 83 M28 74 L42 74 M35 83 L28 94 M35 83 L42 94" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  }
];

/* ============================================================================
   二、4～5 燈左轉號誌＋轉彎延伸線（路口行車導引線）互動情境資料
   ============================================================================ */

const LEFT_TURN_SCENARIOS = {
  with_waiting_box: {
    title: "情境 1：亮「直行箭頭 ⬆️」＋地面【有】左彎待轉區（延伸車道）",
    detail: "✅ 可以往前進入左彎待轉區！當地面畫有兩側白色虛線延伸＋前方白實線停止線的「左彎待轉區」時，只要直行箭頭綠燈亮起，左轉車就可以越過第一道停止線，往前開進待轉區停等（不可直接左轉），等到下一階段「左轉箭頭綠燈 ⬅️」亮起時再完成左轉！",
    lawTag: "依據：交通部設置規則＆臺南市交通局／中都小學堂圖解（有左彎待轉區，直行綠燈可往前待轉）",
    svg: `<svg viewBox="0 0 420 265">
      <rect width="420" height="265" fill="#86EFAC"/>
      <rect x="130" y="0" width="160" height="265" fill="#334155"/>
      <rect x="0" y="75" width="420" height="115" fill="#334155"/>
      <!-- 雙黃線 -->
      <line x1="208" y1="0" x2="208" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="0" x2="212" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="208" y1="190" x2="208" y2="265" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="190" x2="212" y2="265" stroke="#FED90F" stroke-width="3"/>
      <!-- 第一道停止線 -->
      <rect x="212" y="190" width="78" height="6" fill="#FFFFFF"/>
      <text x="348" y="196" fill="#E2E8F0" font-size="10" font-weight="bold">← 第一道停止線</text>
      <!-- 左彎待轉區（兩側白色虛線延伸＋前端白色粗實線） -->
      <path d="M214 188 L210 116" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 5"/>
      <path d="M242 188 L238 116" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 5"/>
      <line x1="208" y1="115" x2="240" y2="115" stroke="#FFFFFF" stroke-width="5.5"/>
      <text x="155" y="112" fill="#FEF08A" font-size="10.5" font-weight="bold">左彎待轉區停止線 →</text>
      <!-- 4燈號誌（直行＋右轉箭頭綠燈亮起） -->
      <rect x="296" y="138" width="114" height="34" rx="8" fill="#0F172A" stroke="#FED90F" stroke-width="2.5"/>
      <circle cx="314" cy="155" r="6.5" fill="#334155"/>
      <circle cx="333" cy="155" r="6.5" fill="#334155"/>
      <circle cx="354" cy="155" r="8" fill="#14532D"/>
      <text x="354" y="159" text-anchor="middle" fill="#4ADE80" font-size="12" font-weight="bold">↑</text>
      <circle cx="378" cy="155" r="8" fill="#14532D"/>
      <text x="378" y="159" text-anchor="middle" fill="#4ADE80" font-size="12" font-weight="bold">→</text>
      <!-- 車輛往前進入左彎待轉區停等（打左轉燈） -->
      <g transform="translate(225, 146) rotate(-6)">
        <rect x="-12" y="-21" width="24" height="42" rx="7" fill="#FF7EB6" stroke="#111827" stroke-width="2.5"/>
        <circle cx="-11" cy="-16" r="3" fill="#FED90F"/>
        <text x="0" y="4" text-anchor="middle" fill="#111827" font-size="9.5" font-weight="900">停這</text>
      </g>
      <path d="M227 215 L226 172" stroke="#4ADE80" stroke-width="3.5" stroke-dasharray="5 4"/>
      <polygon points="226,166 221,175 231,175" fill="#4ADE80"/>
    </svg>`
  },
  no_waiting_box: {
    title: "情境 2：亮「直行箭頭 ⬆️」＋地面【無】左彎待轉區（延伸車道）",
    detail: "🛑 不可越過停止線！若路口沒有劃設「左彎待轉區」，當號誌僅亮直行（或直行＋右轉）箭頭綠燈、左轉箭頭還沒亮時，左轉車必須停在「原本的第一道停止線後方」等待，不可提前開進路口中央（因為下一個燈號不一定是左轉保護時相）。",
    lawTag: "依據：交通部汽車題庫 #506、機車題庫 #454＆臺南市交通局圖解（無待轉區應停停止線後）",
    svg: `<svg viewBox="0 0 420 265">
      <rect width="420" height="265" fill="#86EFAC"/>
      <rect x="130" y="0" width="160" height="265" fill="#334155"/>
      <rect x="0" y="75" width="420" height="115" fill="#334155"/>
      <line x1="208" y1="0" x2="208" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="0" x2="212" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="208" y1="190" x2="208" y2="265" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="190" x2="212" y2="265" stroke="#FED90F" stroke-width="3"/>
      <!-- 僅有第一道停止線（無待轉區） -->
      <rect x="212" y="190" width="78" height="6" fill="#FFFFFF"/>
      <text x="348" y="196" fill="#FEF08A" font-size="11" font-weight="bold">← 停在此停止線後</text>
      <text x="195" y="142" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="bold">（無左彎待轉區，不可越線）</text>
      <!-- 4燈號誌（直行＋右轉箭頭亮起） -->
      <rect x="296" y="138" width="114" height="34" rx="8" fill="#0F172A" stroke="#FED90F" stroke-width="2.5"/>
      <circle cx="314" cy="155" r="6.5" fill="#334155"/>
      <circle cx="333" cy="155" r="6.5" fill="#334155"/>
      <circle cx="354" cy="155" r="8" fill="#14532D"/>
      <text x="354" y="159" text-anchor="middle" fill="#4ADE80" font-size="12" font-weight="bold">↑</text>
      <circle cx="378" cy="155" r="8" fill="#14532D"/>
      <text x="378" y="159" text-anchor="middle" fill="#4ADE80" font-size="12" font-weight="bold">→</text>
      <!-- 車輛停在停止線後方 -->
      <rect x="216" y="202" width="26" height="44" rx="7" fill="#FF7EB6" stroke="#111827" stroke-width="2.5"/>
      <circle cx="217" cy="207" r="3" fill="#FED90F"/>
      <text x="229" y="228" text-anchor="middle" fill="#111827" font-size="10" font-weight="900">停等</text>
    </svg>`
  },
  circle_green_turn: {
    title: "情境 3：亮「圓形綠燈 🟢」（3 燈或 4 燈號誌）",
    detail: "✅ 不用死守在停止線後！無論是三燈式或四燈式號誌，只要亮的是「圓形綠燈」，即具備全向通行功能（左轉、直行、右轉皆可）。左轉車可越過停止線往前移動，在路口禮讓對向直行車與斑馬線行人優先通行後，即可伺機完成左轉！",
    lawTag: "依據：交通部汽車題庫 #514＆內政部國土管理署圖解（圓形綠燈禮讓對向車即可左轉）",
    svg: `<svg viewBox="0 0 420 265">
      <rect width="420" height="265" fill="#86EFAC"/>
      <rect x="130" y="0" width="160" height="265" fill="#334155"/>
      <rect x="0" y="75" width="420" height="115" fill="#334155"/>
      <line x1="208" y1="0" x2="208" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="0" x2="212" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="208" y1="190" x2="208" y2="265" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="190" x2="212" y2="265" stroke="#FED90F" stroke-width="3"/>
      <rect x="212" y="190" width="78" height="6" fill="#FFFFFF"/>
      <!-- 4燈號誌（圓形綠燈亮起） -->
      <rect x="296" y="138" width="114" height="34" rx="8" fill="#0F172A" stroke="#FED90F" stroke-width="2.5"/>
      <circle cx="314" cy="155" r="6.5" fill="#334155"/>
      <circle cx="333" cy="155" r="6.5" fill="#334155"/>
      <circle cx="354" cy="155" r="7" fill="#334155"/>
      <circle cx="380" cy="155" r="9" fill="#22C55E"/>
      <!-- 你的車往前伺機左轉 -->
      <g transform="translate(222, 146) rotate(-25)">
        <rect x="-12" y="-21" width="24" height="42" rx="7" fill="#FF7EB6" stroke="#111827" stroke-width="2.5"/>
      </g>
      <path d="M214 128 Q195 112 110 112" fill="none" stroke="#4ADE80" stroke-width="4" stroke-dasharray="7 5"/>
      <polygon points="98,112 113,105 113,119" fill="#4ADE80"/>
      <!-- 對向直行車（須禮讓） -->
      <rect x="156" y="25" width="26" height="42" rx="7" fill="#38BDF8" stroke="#111827" stroke-width="2.5"/>
      <text x="106" y="48" fill="#BAE6FD" font-size="10" font-weight="bold">先禮讓對向車 →</text>
    </svg>`
  },
  red_light_clear: {
    title: "情境 4：號誌為「紅燈 🔴」與「左轉保護時相 ⬅️」運作循環",
    detail: "① 紅燈時：左彎待轉區必須完全淨空，所有車輛一律停在「第一道停止線後方」（紅燈越線進入待轉區視同闖紅燈！）。② 左轉箭頭綠燈亮起（早開或遲閉保護時相）：原本停在待轉區與停止線後的左轉車，依序完成左轉清空路口。",
    lawTag: "依據：交通部汽車題庫 #488、#502（紅燈時嚴禁越過停止線停入待轉區或斑馬線）",
    svg: `<svg viewBox="0 0 420 265">
      <rect width="420" height="265" fill="#86EFAC"/>
      <rect x="130" y="0" width="160" height="265" fill="#334155"/>
      <rect x="0" y="75" width="420" height="115" fill="#334155"/>
      <line x1="208" y1="0" x2="208" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="0" x2="212" y2="75" stroke="#FED90F" stroke-width="3"/>
      <line x1="208" y1="190" x2="208" y2="265" stroke="#FED90F" stroke-width="3"/>
      <line x1="212" y1="190" x2="212" y2="265" stroke="#FED90F" stroke-width="3"/>
      <rect x="212" y="190" width="78" height="6" fill="#FFFFFF"/>
      <!-- 待轉區虛線框（紅燈時淨空） -->
      <path d="M214 188 L210 116" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 5"/>
      <path d="M242 188 L238 116" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 5"/>
      <line x1="208" y1="115" x2="240" y2="115" stroke="#FFFFFF" stroke-width="5.5"/>
      <text x="155" y="152" fill="#FCA5A5" font-size="10.5" font-weight="bold">紅燈時待轉區淨空 →</text>
      <!-- 紅燈號誌 -->
      <rect x="296" y="138" width="114" height="34" rx="8" fill="#0F172A" stroke="#FED90F" stroke-width="2.5"/>
      <circle cx="314" cy="155" r="8.5" fill="#EF4444"/>
      <circle cx="334" cy="155" r="6.5" fill="#334155"/>
      <circle cx="354" cy="155" r="6.5" fill="#334155"/>
      <circle cx="378" cy="155" r="6.5" fill="#334155"/>
      <!-- 車輛停在第一道停止線後方 -->
      <rect x="216" y="202" width="26" height="44" rx="7" fill="#FF7EB6" stroke="#111827" stroke-width="2.5"/>
      <text x="229" y="228" text-anchor="middle" fill="#111827" font-size="10" font-weight="900">停這</text>
    </svg>`
  }
};

/* ============================================================================
   三、交通部公路局 115 年正式題庫（區分機車題庫與汽車題庫）
   ============================================================================ */

const OFFICIAL_EXAM_BANK = [
  // ==================== 【一】機車駕照正式題庫 (vehicle: "scooter") ====================
  {
    id: "moto_001",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #719",
    question: "行經設有如圖所示「八角形『停』」標誌之路口時，代表什麼意義？",
    options: ["禁止停車", "停車再開", "禁止臨時停車"],
    answer: 1,
    explanation: "八角形紅底白字「停」為「停車再開標誌」，告示車輛行至交岔路口前必須完全停止，確認幹線道無來車且安全後，方得再開。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_stop").svg
  },
  {
    id: "moto_002",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #727",
    question: "行經交岔路口見路面繪有白色倒三角形標線，或設有白底紅邊倒三角形標誌時，代表什麼意義？",
    options: ["讓路線（支線道應減速禮讓幹線道車輛優先通行）", "停止線", "近障礙物線"],
    answer: 0,
    explanation: "白底紅邊倒三角形標誌與路面白色倒三角形標線均為「讓路」指示，告示支線道車輛應減速慢行，禮讓幹線道車輛優先通行。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_yield").svg
  },
  {
    id: "moto_003",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #587",
    question: "騎乘普通重型機車行經設有如圖所示藍底圓形標誌之路口時，代表什麼意義？",
    options: ["機慢車兩段右轉", "機車專行", "機慢車兩段左轉"],
    answer: 2,
    explanation: "此標誌為「機慢車兩段左轉標誌」，告示普通重型機車、輕型機車及慢車行經該路口左轉時，應先靠右駛入待轉區進行兩段式左轉。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_two_stage_left").svg
  },
  {
    id: "moto_004",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #408",
    question: "道路入口設有如圖所示「紅底白橫槓」標誌時，代表什麼意義？",
    options: ["禁止行人通行", "停車再開", "禁止任何車輛進入"],
    answer: 2,
    explanation: "紅底中間一道白色橫槓為「禁止進入標誌」，告示任何車輛（含機車、汽車、自行車）均禁止進入該路段。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_no_entry").svg
  },
  {
    id: "moto_005",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #589",
    question: "路口路面繪設的白色虛線（如圖所示），其名稱與用途為何？",
    options: ["路口行車導引線（引導轉彎車輛沿正確軌跡行駛）", "網狀線", "槽化線"],
    answer: 0,
    explanation: "路口內的白色虛線為「路口行車導引線」，用以引導轉彎車輛循正確弧線駛入銜接車道，並非停止線。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_guide_line").svg
  },
  {
    id: "moto_006",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #724",
    question: "道路中央劃設的「黃色雙實線」是指什麼標線？",
    options: ["禁止停車線", "雙向禁止超車線（分向限制線）", "路寬變更線"],
    answer: 1,
    explanation: "黃色雙實線（分向限制線）用以劃分對向車道，雙向車輛均禁止跨越超車或迴轉。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_double_yellow").svg
  },
  {
    id: "moto_007",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #725",
    question: "道路邊緣劃設的「紅色實線」是指什麼標線？",
    options: ["停止線", "禁止臨時停車線", "車輛停放線"],
    answer: 1,
    explanation: "紅色實線為「禁止臨時停車線」，除另有規定外全天 24 小時禁止臨時停車及停車。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_red_yellow_curb").svg
  },
  {
    id: "moto_008",
    vehicle: "scooter",
    category: "signs",
    sourceLabel: "交通部115年機車筆試題庫 #555",
    question: "行車遇「閃光紅燈」號誌時，關於其交通意義及駕駛人應有之行為，下列敘述何者正確？",
    options: [
      "閃光紅燈表示警告，車輛應減速接近，注意安全後通過",
      "閃光紅燈視同「停車再開」，車輛應先停車，確認安全後方可通行",
      "閃光紅燈表示前方為次要道路，確認幹道無來車後即可通過"
    ],
    answer: 1,
    explanation: "閃光紅燈視同「停車再開」，車輛應減速接近，先停止於交岔路口前，讓幹線道車優先通行後認為安全時，方得續行。",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_flash_red").svg
  },
  {
    id: "moto_009",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #454",
    question: "該路口未劃設左彎待轉區，機車行駛於左轉專用車道，當「直行箭頭綠燈」亮起時（左轉箭頭未亮）超越停止線進入路口內停等左轉，此行為應如何認定？",
    options: [
      "依直行號誌合法進入路口停等，無違規",
      "違反轉彎時不依標線、號誌指示之規定",
      "視同闖紅燈，應依處罰條例第 53 條舉發"
    ],
    answer: 1,
    explanation: "多時相號誌僅亮「直行箭頭綠燈」而左轉箭頭尚未亮起時，左轉車道車輛應停在第一道停止線後方等待，越線進入路口停等左轉屬違反號誌指示。",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_arrow_green").svg
  },
  {
    id: "moto_010",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #548",
    question: "兩輛機車從不同方向，同時抵達一個未設有任何交通號誌或停（讓）標誌（線）且進入路口行向車道數相同的交叉路口，若兩車皆為直行，關於通行的優先權，下列何者正確？",
    options: [
      "右方車應讓左方車輛優先通行",
      "左方車應讓右方車輛優先通行",
      "應由車速較快的車輛優先通行"
    ],
    answer: 1,
    explanation: "依據《道路交通安全規則》第 102 條，未劃分干、支線道且車道數相同，同為直行車或轉彎車者，左方車應暫停讓右方車先行。"
  },
  {
    id: "moto_011",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #553",
    question: "機車行經行人穿越道時，遇行人違規闖紅燈穿越，關於駕駛人之處置方式，下列敘述何者正確？",
    options: [
      "行人違規在先，駕駛人依號誌行駛具有路權，按鳴喇叭警示後得逕行通過",
      "行人違規時駕駛人雖應減速，但若發生碰撞，肇事責任歸屬於違規之行人",
      "行人違規要受罰，駕駛人仍應注意停讓行人先行通過"
    ],
    answer: 2,
    explanation: "行人違規闖紅燈雖應受罰，但車輛行近行人穿越道遇有行人穿越時，無論有無號誌指示，駕駛人均應暫停讓行人先行通過。"
  },
  {
    id: "moto_012",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #577",
    question: "機車行駛至交岔路口，其轉彎應依標誌或標線之規定行駛，無標誌或標線者，內側車道設有禁行機車標誌或標線者，應如何左轉？",
    options: ["兩段方式進行左轉", "可以由內側左轉", "由其他車道左轉"],
    answer: 0,
    explanation: "依據《道路交通安全規則》第 99 條，內側車道設有禁行機車標誌或標線者，普通重型機車及輕型機車應依兩段方式進行左轉。"
  },
  {
    id: "moto_013",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #603",
    question: "機車行至設有「機慢車兩段左轉」標誌之路口，遇深夜時段車流稀少，關於左轉方式，下列敘述何者正確？",
    options: [
      "深夜離峰時段車流量低，確認安全無虞後得直接左轉",
      "無論車流量多寡或時段，均應依規定進行兩段式左轉",
      "該標誌屬建議性質，駕駛人得視現場車流狀況自行判斷左轉方式"
    ],
    answer: 1,
    explanation: "設有「機慢車兩段左轉」標誌之路口，除非附牌另有標示管制時段，否則無論白天或深夜車流多寡，均應依規定進行兩段式左轉。"
  },
  {
    id: "moto_014",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #462",
    question: "自中華民國 112 年 6 月 30 日起，新考領之汽車駕駛執照是否可以駕駛輕型機車？",
    options: [
      "可以，汽車駕照仍包含輕型機車的駕駛資格",
      "不可以，新考領的汽車駕照已不再具備駕駛輕型機車之資格",
      "須經過筆試，通過後方可駕駛輕型機車"
    ],
    answer: 1,
    explanation: "自 112 年 6 月 30 日起修法實施，新考領汽車駕照者不再具備駕駛普通輕型機車資格，騎乘輕型機車仍須考領機車駕照。"
  },
  {
    id: "moto_015",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #791",
    question: "機車行駛於最外側車道要進入待轉區時，方向燈的使用方式何者正確？",
    options: ["需打右轉方向燈", "需打左轉方向燈", "無須打方向燈"],
    answer: 2,
    explanation: "依交通部最新題庫規範，機車原本即行駛於最外側車道，直行進入前方機慢車左轉待轉區並無變換車道或轉彎行為，無須打方向燈。"
  },
  {
    id: "moto_016",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #774",
    question: "騎乘機車行駛時，應與路邊停放之車輛保持多少安全間隔，以避免突發狀況（如車門開啟）？",
    options: ["保持隨時可煞停的距離", "至少 1 公尺（約 1 個車門）以上", "50 公分以上"],
    answer: 1,
    explanation: "行經路邊停放之車輛旁，應保持至少 1 公尺（約一個車門寬度）以上安全間隔，以防車內人員突然開啟車門發生碰撞。"
  },
  {
    id: "moto_017",
    vehicle: "scooter",
    category: "rules",
    sourceLabel: "交通部115年機車筆試題庫 #572",
    question: "行駛中發現前方大型車輛開啟右轉方向燈準備右轉，騎士應如何因應？",
    options: [
      "趁大型車輛減速時從其右側加速超越",
      "減速並保持距離在大型車輛後方，避免進入其右側內輪差範圍",
      "緊靠大型車輛右後方跟隨轉彎"
    ],
    answer: 1,
    explanation: "大型車右轉時前後輪會產生極大「內輪差」且右側有嚴重視野死角，機車應減速退後保持距離，切勿從大型車右側鑽入。"
  },
  {
    id: "moto_018",
    vehicle: "scooter",
    category: "hazard",
    sourceLabel: "交通部機車危險感知題庫 #002",
    question: "身為騎士的您，行經號誌化路口，當對向有左轉車輛時，應如何行駛較為安全？",
    options: [
      "只要注意路口紅綠燈號，綠燈亮起就代表可以通行，無須注意周遭車輛",
      "隨時注意周遭車輛，感知對向車輛可能未依規定轉彎，須預作準備",
      "對向車輛轉彎未依規定顯示方向燈，所以我車要加速通過路口"
    ],
    answer: 1,
    explanation: "綠燈直行雖享有優先路權，但防禦駕駛應隨時感知對向轉彎車可能未禮讓直行車而搶先左轉，提前減速預作煞停準備。"
  },
  {
    id: "moto_019",
    vehicle: "scooter",
    category: "hazard",
    sourceLabel: "交通部機車危險感知題庫 #018",
    question: "身為騎士的您，如欲從停靠路邊公車站的公車左側繞行，應如何行駛較安全？",
    options: [
      "先顯示左方向燈，透過照後鏡及擺頭觀察左方及後方有無來車，判斷安全距離並注意公車動態，確認安全才可超越",
      "機車駕駛人欲超越公車時，須顯示方向燈並注意公車車輛動向後，即可從公車右側超越",
      "注意公車動態，如遇隔壁車道有車輛行駛，可從公車左側在車陣中同車道超越"
    ],
    answer: 0,
    explanation: "繞越路邊停靠公車前，應先開啟左方向燈、看照後鏡並擺頭確認左後方盲點無來車，同時留意公車是否突然向左起步駛出。"
  },
  {
    id: "moto_020",
    vehicle: "scooter",
    category: "hazard",
    sourceLabel: "交通部機車危險感知題庫 #022",
    question: "身為騎士的您，遇救護車輛執行任務穿越交岔路口時，應如何行駛較安全？",
    options: [
      "減速，閃過救護車並通過路口",
      "救護車闖紅燈，無須避讓停等",
      "聽聞救護車即應減速避讓，不得跟隨疾駛"
    ],
    answer: 2,
    explanation: "聞有救護車、消防車、警備車等執行緊急任務之警號時，不論來自何方或號誌為何，均應立即減速避讓，且不得在後跟隨急駛。"
  },

  // ==================== 【二】汽車駕照正式題庫 (vehicle: "car") ====================
  {
    id: "car_001",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #580",
    question: "路口內繪設的白色虛線（如圖所示），其名稱與用途為何？",
    options: ["路口行車導引線（引導轉彎車輛循正確路徑行駛）", "網狀線", "槽化線"],
    answer: 0,
    explanation: "路口內劃設之白色虛線為「路口行車導引線」，用以引導轉彎車輛沿正確軌跡駛入銜接車道，防止切西瓜跨越對向車道。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_guide_line").svg
  },
  {
    id: "car_002",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #506",
    question: "車道設有「左轉彎專用道」，當僅「直行及右轉綠箭頭」亮起時（左轉箭頭未亮），汽車駕駛人逕行透過左轉彎專用道左轉之法律後果為何？",
    options: [
      "視同「闖紅燈」，因該方向箭頭未亮即禁止通行",
      "視為「合法轉彎」，但須負絕對路權之注意義務",
      "視為「轉彎時，不依標誌、標線、號誌指示」，處罰鍰"
    ],
    answer: 2,
    explanation: "在多時相箭頭號誌路口，僅亮直行及右轉箭頭綠燈而左轉箭頭未亮時，不得左轉，違者依「轉彎時不依標誌、標線、號誌指示」處罰鍰。",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_arrow_green").svg
  },
  {
    id: "car_003",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #514",
    question: "在設有「左轉箭頭」及「圓形」綠燈的交岔路口，若此時亮起「圓形綠燈」，下列敘述何者正確？",
    options: [
      "圓形綠燈具備全向通行功能，車輛在禮讓對向直行車後可以左轉",
      "必須等待左轉箭頭綠燈亮起後，才可以左轉",
      "圓形綠燈亮起時，任何情況下均禁止左轉"
    ],
    answer: 0,
    explanation: "亮起「圓形綠燈」時具備全向通行功能，車輛在禮讓對向直行車及行人優先通行後可以左轉；若亮「左轉箭頭綠燈」則進入左轉保護時相。"
  },
  {
    id: "car_004",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #106",
    question: "道路入口設有如圖所示「紅底白橫槓」標誌時，代表什麼意義？",
    options: ["禁止行人通行", "停車再開", "禁止任何車輛進入"],
    answer: 2,
    explanation: "紅底白橫槓為「禁止進入標誌」（禁制標誌），告示任何車輛均禁止進入該路段。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_no_entry").svg
  },
  {
    id: "car_005",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #122",
    question: "道路中央劃設的「黃色雙實線」為何種標線，其作用為何？",
    options: [
      "單向禁止超車線",
      "雙向禁止超車線（分向限制線，雙向禁止跨越超車或迴轉）",
      "車道線"
    ],
    answer: 1,
    explanation: "黃色雙實線（分向限制線）用以劃分對向車道，雙向車輛均禁止跨越超車或迴轉。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_double_yellow").svg
  },
  {
    id: "car_006",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #124",
    question: "同向車道之間劃設的「白色雙實線」為何種標線？",
    options: ["分向限制線", "雙向禁止超車線", "禁止變換車道線"],
    answer: 2,
    explanation: "白色雙實線（雙邊禁止變換車道線）用以分隔同向車道，兩側車輛均禁止跨越變換車道。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_double_white").svg
  },
  {
    id: "car_007",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #509",
    question: "關於「閃光紅燈」與「閃光黃燈」之區別，下列敘述何者正確？",
    options: [
      "閃光紅燈表示車輛應「停車再開」；閃光黃燈表示車輛應「減速接近，注意安全，小心通過」",
      "兩者皆只需放慢油門即可通過",
      "閃光黃燈必須完全停止後再開；閃光紅燈則只需減速"
    ],
    answer: 0,
    explanation: "閃光紅燈設於支線道，表示「停車再開」；閃光黃燈設於幹線道，表示「警告」，應減速接近小心通過。",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_flash_red").svg
  },
  {
    id: "car_008",
    vehicle: "car",
    category: "signs",
    sourceLabel: "交通部115年汽車筆試題庫 #198",
    question: "我國公路路線編號標誌以不同外框形狀區分道路等級，下列配對何者正確？",
    options: [
      "國道為梅花形、省道為方形、市縣道為盾形",
      "國道為梅花形、省道為盾形、市縣道為方形",
      "國道為盾形、省道為梅花形、市縣道為三角形"
    ],
    answer: 1,
    explanation: "我國公路路線編號外框：國道為「梅花形」、省道為「盾牌形」（藍底一般省道、紅底快速公路）、市縣道為「方形」。",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_provincial_hwy").svg
  },
  {
    id: "car_009",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #1089",
    question: "駕駛自小客車接近路口，號誌轉為紅燈，前方枕木紋行人穿越道上有行人正在通行。下列關於停車等候位置的敘述，何者最正確？",
    options: [
      "只要車輛前輪未壓到第一條白色枕木紋標線即可",
      "車輛前緣應停在行人穿越道前方至少 3 公尺以上處，約相當於一個車道寬或四條枕木紋以上的距離",
      "將車輛停在行人穿越道的枕木紋標線之間等候，以便綠燈時能最快起步"
    ],
    answer: 1,
    explanation: "行近行人穿越道遇有行人穿越時，車輛前緣應距離行人行進方向保持至少 3 公尺（約一個車道寬或 3～4 條枕木紋）以上距離暫停禮讓。"
  },
  {
    id: "car_010",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #449",
    question: "為消除「A 柱視野死角」並落實行人優先，汽車轉彎行近行人穿越道前，最安全的作法是：",
    options: [
      "減速後暫停並擺頭察看 A 柱後方是否有行人，確認無人始得通過",
      "只要沒看到行人就直接轉彎",
      "按鳴喇叭示警行人即直接轉彎"
    ],
    answer: 0,
    explanation: "汽車前擋風玻璃兩側的 A 柱在轉彎時極易遮擋行人，轉彎前應減速並身體微幅前傾擺頭確認 A 柱後方視野死角。"
  },
  {
    id: "car_011",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #450",
    question: "所謂「二段式開門方法」，是指：",
    options: [
      "將車門分兩次開，不必確認前後方有無來車及行人",
      "先打開車門少許，並確認前後方無來車及行人後再打開",
      "以上皆是"
    ],
    answer: 1,
    explanation: "路邊停車開啟車門前應先看照後鏡並轉頭確認後方來車，先微開車門約 10～15 公分再次確認無機車或自行車接近後，再完全推開。"
  },
  {
    id: "car_012",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #484",
    question: "兩輛汽車從不同方向，同時抵達無號誌路口且進入路口行向車道數相同，關於通行的優先權，下列何者正確？",
    options: [
      "左方為直行車，右方為轉彎車，左方車應讓右方車先行",
      "兩車均為直行車，左方車應讓右方車先行",
      "兩車均為直行車，右方車應讓左方車先行"
    ],
    answer: 1,
    explanation: "無號誌且未分干支線、車道數相同之路口，轉彎車應讓直行車先行；兩車同為直行車或同為轉彎車時，左方車應讓右方車先行。"
  },
  {
    id: "car_013",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #499",
    question: "在設有號誌路口，紅燈亮起時，直接右轉，係屬何種違規行為？",
    options: ["屬闖紅燈行為", "不屬闖紅燈行為，屬紅燈右轉行為", "只要沒肇事就不屬闖紅燈行為"],
    answer: 0,
    explanation: "在設有行車管制號誌路口，面對圓形紅燈亮起時未依號誌指示逕行右轉，依法均認定屬闖紅燈違規行為（除非設有右轉箭頭綠燈）。"
  },
  {
    id: "car_014",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #229",
    question: "汽車行駛高速公路，在正常天候狀況下，行駛速率為每小時 100 公里時，前後兩車間之最小行車安全距離為多少？",
    options: [
      "大型車為 80 公尺，小型車為 50 公尺",
      "大型車為 90 公尺，小型車為 50 公尺",
      "大型車為 80 公尺，小型車為 60 公尺"
    ],
    answer: 0,
    explanation: "在正常天候狀況下，小型車安全距離為「速率（公里）除以 2」公尺（100 ÷ 2 = 50 公尺）；大型車為「速率減 20」公尺（100 - 20 = 80 公尺）。"
  },
  {
    id: "car_015",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #5",
    question: "駕駛配備有 Level 2 等級先進駕駛輔助系統（ADAS）的新車行駛於國道。關於在駕駛過程中的行為與認知，下列哪一項最符合安全規範？",
    options: [
      "認知到目前的系統對「靜止工程車」辨識有限制，行經施工路段時應主動介入駕駛，而非依賴系統",
      "系統會自動跟車與修正方向盤，可以趁機滑手機或閉目養神",
      "因為系統能辨識車道線，所以行駛於大雨或大霧路段時，交給電腦操作比人工駕駛更安全"
    ],
    answer: 0,
    explanation: "Level 2 屬於駕駛輔助系統而非全自動駕駛，對靜止障礙物（如國道施工緩撞車）及惡劣天候辨識有限制，駕駛人必須雙手握方向盤並隨時主動監控路況。"
  },
  {
    id: "car_016",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #209",
    question: "駕駛人行駛高速公路，發現應從前方匝道駛出，但目前所在車道與外側出口車道之間繪有白色雙實線「禁止變換車道線」，應如何處置？",
    options: [
      "開啟方向燈並確認安全後，即可跨越白色雙實線變換至出口車道",
      "不得跨越白色雙實線，應繼續前行至下一交流道再繞回",
      "減速至低於 40 公里後，可短暫跨越白色雙實線駛入出口車道"
    ],
    answer: 1,
    explanation: "出口匝道前常劃設白色雙實線「禁止變換車道線」，嚴禁臨時硬切跨越，應繼續前行至下一個交流道再迴轉繞回。"
  },
  {
    id: "car_017",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #158",
    question: "自中華民國 115 年 2 月 28 日起新登檢領照之自用小客車有黏貼隔熱紙者，前擋風玻璃可見光透過率應為多少以上？",
    options: ["50% 以上", "60% 以上", "70% 以上"],
    answer: 2,
    explanation: "依據交通部 115 年最新規定，自 115 年 2 月 28 日起新登檢領照之自用小客車黏貼隔熱紙者，前擋風玻璃可見光透過率應達 70% 以上，確保夜間及雨天視線清晰。"
  },
  {
    id: "car_018",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部115年汽車筆試題庫 #692",
    question: "行經積水路面時，若感覺車輛產生「水漂現象」（輪胎失去抓地力浮於水面），應如何處置？",
    options: [
      "立即用力踩下煞車，試圖增加阻力",
      "握穩方向盤維持直線，並緩慢鬆開油門，切勿急踩煞車",
      "大力踩下油門，衝出積水區"
    ],
    answer: 1,
    explanation: "發生水漂現象時輪胎已失去抓地力，切忌急踩煞車或猛打方向盤，應雙手握穩方向盤維持直線並緩慢鬆開油門，待輪胎恢復抓地力。"
  },
  {
    id: "car_019",
    vehicle: "car",
    category: "hazard",
    sourceLabel: "交通部汽車危險感知題庫 #危感-01",
    question: "行經路口時，對向的車輛持續顯示方向燈並未減速接近路口，你應該怎麼做？",
    options: [
      "先減速，並確認安全後再行駛",
      "按鳴喇叭或變換燈光，提醒該車輛讓你先通過",
      "直行車優先，預判對方會讓我先行"
    ],
    answer: 0,
    explanation: "對向轉彎車未減速接近路口時，極可能搶快左轉切過車道，駕駛人應提前鬆油門減速備煞，確認安全後再行駛。"
  },
  {
    id: "car_021",
    vehicle: "car",
    category: "rules",
    sourceLabel: "交通部路口左彎待轉區規範",
    question: "汽車行駛於左轉專用車道，路口號誌僅亮「直行箭頭綠燈」（左轉箭頭未亮），但前方地面劃設有「左彎待轉區」（兩側白色虛線延伸與前方停止線）時，左轉車應如何行駛？",
    options: [
      "可以越過第一道停止線，往前駛入左彎待轉區停等，待左轉箭頭綠燈亮起時再左轉",
      "紅燈或直行箭頭亮起時皆可直接左轉通過路口",
      "必須停在第一道停止線後方，絕對不可進入左彎待轉區"
    ],
    answer: 0,
    explanation: "當路口劃設有「左彎待轉區」（延伸車道）時，直行箭頭綠燈亮起即可向前駛入待轉區停在前端停止線後，等左轉箭頭綠燈亮起再左轉（但紅燈時待轉區必須淨空）。",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_guide_line").svg
  },
  {
    id: "car_020",
    vehicle: "car",
    category: "hazard",
    sourceLabel: "交通部汽車危險感知題庫 #危感-06",
    question: "右轉時，路口的行人穿越道上有行人通行，你應該怎麼做？",
    options: [
      "減速暫停讓行人先行",
      "保持速度，並在行人進入本車行駛路線前通過",
      "按鳴喇叭，提醒行人本車先行"
    ],
    answer: 0,
    explanation: "車輛轉彎行近行人穿越道有行人通行時，應減速暫停讓行人先行通過（保持 3 公尺以上安全距離）。"
  }
];

/**
 * 視覺配對與真假辨識題庫
 */
const VISUAL_CHALLENGE_BANK = [
  {
    id: "vis_01",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "停車再開標誌",
    promptMeaning: "告示車輛行至交岔路口前必須「完全停止」，確認幹線道無來車安全後，方得再開。",
    tfStatement: "八角形紅底白字「停」標誌為「停車再開標誌」，車輛行至路口前必須完全停止確認安全後才可起步。",
    tfIsTrue: true,
    explanation: "依據《道路交通標誌標線號誌設置規則》第 58 條，八角形「停」標誌表示必須完全停止（車輪靜止）確認安全後方得再開。",
    lawRef: "設置規則第 58 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_stop").svg
  },
  {
    id: "vis_02",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "讓路標誌",
    promptMeaning: "白底紅邊倒三角形，告示支線道車輛應減速慢行，禮讓幹線道車輛優先通行。",
    tfStatement: "白底紅邊倒三角形標誌代表「前方有陡坡」，提醒駕駛人注意煞車。",
    tfIsTrue: false,
    explanation: "白底紅邊倒三角形是全台唯一的「讓路標誌」，告示支線道車輛應減速禮讓幹線道車輛優先通行。",
    lawRef: "設置規則第 59 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_yield").svg
  },
  {
    id: "vis_03",
    vehicles: ["scooter"],
    visualType: "sign",
    title: "機慢車兩段左轉標誌",
    promptMeaning: "告示普通重型機車、輕型機車及慢車行經該路口左轉時，應先靠右駛入待轉區兩段式左轉。",
    tfStatement: "看到此藍底圓形標誌時，普通重型機車左轉應先靠右行駛至待轉區停等。",
    tfIsTrue: true,
    explanation: "依據《道路交通標誌標線號誌設置規則》第 65 條，設有此標誌之路口，機慢車左轉應依兩段式左轉規定行駛。",
    lawRef: "設置規則第 65 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_two_stage_left").svg
  },
  {
    id: "vis_04",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "禁止進入標誌",
    promptMeaning: "紅底白橫槓圓形標誌，告示任何車輛均禁止進入該路段。",
    tfStatement: "此標誌為「禁止進入標誌」，任何汽車、機車與自行車均不得駛入。",
    tfIsTrue: true,
    explanation: "紅底中間一道白色橫槓為「禁止進入標誌」，常見於單行道出口端，任何車輛均禁止進入。",
    lawRef: "設置規則第 60 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_no_entry").svg
  },
  {
    id: "vis_05",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "禁止臨時停車標誌",
    promptMeaning: "藍底紅邊雙交叉斜線（✕），告示車輛嚴禁在該路段臨時停車及停車。",
    tfStatement: "此藍底紅叉標誌為「禁止停車標誌」，只要不熄火就可以在路邊臨停 3 分鐘。",
    tfIsTrue: false,
    explanation: "雙交叉斜線（✕）是「禁止臨時停車標誌」（對應路邊紅線），連臨停都不行；單斜線（／）才是「禁止停車標誌」。",
    lawRef: "設置規則第 80 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_no_stopping").svg
  },
  {
    id: "vis_06",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "當心行人標誌",
    promptMeaning: "紅邊三角形內繪有行人圖案，警告駕駛人前方有行人穿越道或行人活動，應減速準備停讓。",
    tfStatement: "三角形紅邊標誌屬於「警告標誌」，此圖提醒駕駛人前方有行人穿越道或行人活動。",
    tfIsTrue: true,
    explanation: "紅邊正三角形為警告標誌，此標誌為「當心行人」，提醒駕駛人提前降速並注意停讓行人。",
    lawRef: "設置規則第 44 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_pedestrian").svg
  },
  {
    id: "vis_07",
    vehicles: ["scooter", "car"],
    visualType: "sign",
    title: "道路施工標誌",
    promptMeaning: "橙底黑邊三角形標誌，警告駕駛人前方道路正在施工，應減速慢行小心通過。",
    tfStatement: "施工標誌採用醒目的「橙底黑圖案」，提醒駕駛人前方施工應減速慢行。",
    tfIsTrue: true,
    explanation: "依規定道路施工警告標誌採用橙色底黑色邊線及圖案，提醒駕駛人注意前方工區與人員機具。",
    lawRef: "設置規則第 54 條",
    svg: SIGNS_CATALOG.find(s => s.id === "sign_road_work").svg
  },
  {
    id: "vis_08",
    vehicles: ["scooter", "car"],
    visualType: "marking",
    title: "路口行車導引線（白色虛線延伸線）",
    promptMeaning: "設於路口內，以白色虛線引導轉彎車輛沿正確弧線軌跡駛入銜接車道。",
    tfStatement: "路口內的白色虛線「路口行車導引線」等同於第二道停止線，左轉燈未亮時應直接開到導引線中間停等。",
    tfIsTrue: false,
    explanation: "路口行車導引線只是轉彎軌跡輔助線，並非停止線！左轉箭頭綠燈未亮時，車輛仍須停在原本的第一道停止線後方。",
    lawRef: "設置規則第 175 條",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_guide_line").svg
  },
  {
    id: "vis_09",
    vehicles: ["scooter", "car"],
    visualType: "marking",
    title: "雙黃實線（分向限制線）",
    promptMeaning: "用以劃分對向車道，雙向車輛均嚴禁超車、跨越或迴轉。",
    tfStatement: "雙黃實線用於分隔同向車道，只要打方向燈就可以變換車道。",
    tfIsTrue: false,
    explanation: "黃線用來分隔「對向」車流，雙黃實線更是雙向嚴禁超車、跨越或迴轉；分隔同向車道的實線是「雙白實線」。",
    lawRef: "設置規則第 165 條",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_double_yellow").svg
  },
  {
    id: "vis_10",
    vehicles: ["scooter", "car"],
    visualType: "marking",
    title: "雙白實線（禁止變換車道線）",
    promptMeaning: "用以分隔同向車道，兩側同向車輛均禁止跨越變換車道。",
    tfStatement: "白色標線分隔同向車流，看到雙白實線時，左右兩側車道均禁止變換車道。",
    tfIsTrue: true,
    explanation: "白色標線分隔同向車道，雙白實線常見於路口停止線前或隧道內，兩側車輛均不得壓線變換車道。",
    lawRef: "設置規則第 167 條",
    svg: MARKINGS_CATALOG.find(m => m.id === "mark_double_white").svg
  },
  {
    id: "vis_11",
    vehicles: ["scooter", "car"],
    visualType: "signal",
    title: "閃光紅燈號誌",
    promptMeaning: "設於支線道，表示「停車再開」，車輛應先停止於交岔路口前，讓幹線道車優先通行後安全方得續行。",
    tfStatement: "深夜行經閃光紅燈路口時，只要左右看沒車，減速慢行直接通過即可，不需要完全停車。",
    tfIsTrue: false,
    explanation: "閃光紅燈代表「停車再開」，無論白天或深夜，車輛都必須在停止線前完全停下，確認幹線道無來車後才可通過。",
    lawRef: "設置規則第 211 條",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_flash_red").svg
  },
  {
    id: "vis_12",
    vehicles: ["scooter", "car"],
    visualType: "signal",
    title: "圓形紅燈號誌",
    promptMeaning: "表示車輛禁止通行，不得超越停止線或進入路口（含禁止紅燈右轉）。",
    tfStatement: "台灣交通規則中，圓形紅燈亮起時，車輛不得紅燈右轉（除非另有右轉箭頭綠燈亮起）。",
    tfIsTrue: true,
    explanation: "圓形紅燈禁止車輛超越停止線通行，未設右轉箭頭綠燈而逕行紅燈右轉者，依闖紅燈論處。",
    lawRef: "設置規則第 206 條",
    svg: SIGNALS_CATALOG.find(s => s.id === "sig_red").svg
  }
];

const BADGES_LIST = [
  {
    id: "badge_first_try",
    icon: "🌱",
    title: "重返駕訓班",
    desc: "完成第 1 局官方題庫闖關測驗，踏出複習第一步！"
  },
  {
    id: "badge_sharp_eye",
    icon: "👀",
    title: "鷹眼辨識王",
    desc: "在單局測驗中獲得 85%（含）以上的高正確率！"
  },
  {
    id: "badge_speedster",
    icon: "⚡",
    title: "閃電反應王",
    desc: "完成 1 次「60 秒限時挑戰」並答對至少 5 題！"
  },
  {
    id: "badge_fixer",
    icon: "🛠️",
    title: "錯題終結者",
    desc: "透過錯題複習功能重練並成功答對曾做錯的題目！"
  },
  {
    id: "badge_points_300",
    icon: "🍩",
    title: "甜甜圈優良駕駛",
    desc: "累積交通安全學習積分達到 300 分！"
  },
  {
    id: "badge_master_800",
    icon: "👑",
    title: "交通法規大師",
    desc: "累積交通安全學習積分達到 800 分以上！"
  }
];

/* ============================================================================
   四、localStorage 狀態管理
   ============================================================================ */

const STORAGE_KEY = "dont_forget_license_official_v5";

const DEFAULT_RECORDS = {
  totalScore: 0,
  completedQuizzes: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  bestAccuracy: 0,
  timedBestCorrect: 0,
  fixedWrongCount: 0,
  wrongQuestionIds: []
};

let userRecords = loadRecords();

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_RECORDS));
    return { ...JSON.parse(JSON.stringify(DEFAULT_RECORDS)), ...JSON.parse(raw) };
  } catch (err) {
    console.warn("讀取 localStorage 失敗：", err);
    return JSON.parse(JSON.stringify(DEFAULT_RECORDS));
  }
}

function saveRecords() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userRecords));
  } catch (err) {
    console.warn("儲存 localStorage 失敗：", err);
  }
  syncAllDisplays();
}

function showToast(msg) {
  const el = document.getElementById("toastBox");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ============================================================================
   五、頁面導覽與全域同步
   ============================================================================ */

let signFilterCategory = "all";
let signSearchKeyword = "";
let markingFilterCategory = "all";
let selectedVehicleBank = "scooter";

window.navigateTo = navigateTo;
function navigateTo(pageId) {
  if (gameSession.timerId && pageId !== "game") {
    clearInterval(gameSession.timerId);
    gameSession.timerId = null;
  }

  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageId}`);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
  syncAllDisplays();
}

function syncAllDisplays() {
  const navScore = document.getElementById("navScore");
  const gameBannerScore = document.getElementById("gameBannerScore");
  if (navScore) navScore.textContent = userRecords.totalScore;
  if (gameBannerScore) gameBannerScore.textContent = userRecords.totalScore;

  const scooterCountEl = document.getElementById("scooterBankCount");
  const carCountEl = document.getElementById("carBankCount");
  if (scooterCountEl) {
    scooterCountEl.textContent = OFFICIAL_EXAM_BANK.filter(q => q.vehicle === "scooter").length;
  }
  if (carCountEl) {
    carCountEl.textContent = OFFICIAL_EXAM_BANK.filter(q => q.vehicle === "car").length;
  }

  const homeTotalScore = document.getElementById("homeTotalScore");
  const homeQuizCount = document.getElementById("homeQuizCount");
  const homeAccuracy = document.getElementById("homeAccuracy");
  const homeWrongCount = document.getElementById("homeWrongCount");

  if (homeTotalScore) {
    homeTotalScore.textContent = `${userRecords.totalScore} 分`;
    homeQuizCount.textContent = `${userRecords.completedQuizzes} 局`;
    homeWrongCount.textContent = `${userRecords.wrongQuestionIds.length} 題`;
    if (userRecords.totalAnswered === 0) {
      homeAccuracy.textContent = "尚未作答";
    } else {
      const rate = Math.round((userRecords.totalCorrect / userRecords.totalAnswered) * 100);
      homeAccuracy.textContent = `${rate}%（${userRecords.totalCorrect}/${userRecords.totalAnswered}題）`;
    }
  }

  renderSignsCatalog();
  renderMarkingsCatalog();
  renderSignalsCatalog();
  renderRecordsPage();
}

/* ============================================================================
   六、三大圖鑑渲染與 4～5 燈左轉模擬器
   ============================================================================ */

function renderSignsCatalog() {
  const grid = document.getElementById("signsCatalogGrid");
  const totalBadge = document.getElementById("totalSignsBadge");
  if (!grid) return;

  if (totalBadge) totalBadge.textContent = SIGNS_CATALOG.length;

  const kw = signSearchKeyword.trim().toLowerCase();
  const filtered = SIGNS_CATALOG.filter((item) => {
    const matchCat = signFilterCategory === "all" || item.category === signFilterCategory;
    const matchKw =
      !kw ||
      item.name.toLowerCase().includes(kw) ||
      item.meaning.toLowerCase().includes(kw) ||
      item.usage.toLowerCase().includes(kw) ||
      item.categoryName.toLowerCase().includes(kw);
    return matchCat && matchKw;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center;">找不到符合「${signSearchKeyword}」的交通標誌，請嘗試其他關鍵字或切換分類。</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (sign) => `
      <article class="sign-item-card" data-detail-type="sign" data-item-id="${sign.id}" role="button" tabindex="0">
        <div class="sign-card-top">
          <span class="cat-badge cat-${sign.category}">${sign.categoryName}</span>
          <span class="muted-text" style="font-size:0.8rem; font-weight:800;">點擊看詳解 🔍</span>
        </div>
        <div class="sign-svg-box">${sign.svg}</div>
        <h3>${sign.name}</h3>
        <p class="sign-meaning-preview">${sign.meaning}</p>
        <div class="sign-usage-box">💡 用途：${sign.usage}</div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".sign-item-card").forEach((card) => {
    const openFn = () => openItemDetailModal("sign", card.dataset.itemId);
    card.addEventListener("click", openFn);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFn();
      }
    });
  });
}

function renderMarkingsCatalog() {
  const grid = document.getElementById("markingsGrid");
  const totalBadge = document.getElementById("totalMarkingsBadge");
  if (!grid) return;

  if (totalBadge) totalBadge.textContent = MARKINGS_CATALOG.length;

  const list =
    markingFilterCategory === "all"
      ? MARKINGS_CATALOG
      : MARKINGS_CATALOG.filter((m) => m.category === markingFilterCategory);

  grid.innerHTML = list
    .map(
      (m) => `
      <article class="marking-card">
        <div class="marking-visual">${m.svg}</div>
        <div class="marking-body">
          <h3>${m.name}</h3>
          <p class="muted-text">${m.meaning}</p>
          <div class="marking-rule-pill">📌 ${m.rule}（${m.lawRef}）</div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderSignalsCatalog() {
  const grid = document.getElementById("signalsGrid");
  if (!grid) return;

  grid.innerHTML = SIGNALS_CATALOG.map(
    (sig) => `
    <article class="card signal-card">
      <div class="signal-icon-box">${sig.svg}</div>
      <div class="signal-info">
        <h3>${sig.name}</h3>
        <p>${sig.meaning}</p>
        <div class="marking-rule-pill">⚠️ ${sig.rule}（${sig.lawRef}）</div>
      </div>
    </article>
  `
  ).join("");
}

function updateSignalSimulator(simKey) {
  const target = SIGNALS_CATALOG.find((s) => s.simKey === simKey) || SIGNALS_CATALOG[0];
  const nameEl = document.getElementById("simSignalName");
  const ruleEl = document.getElementById("simSignalRule");
  const lawEl = document.getElementById("simSignalLaw");
  const stageEl = document.getElementById("simVisualStage");
  if (!nameEl || !stageEl) return;

  nameEl.textContent = target.name;
  ruleEl.textContent = `${target.meaning} ${target.rule}`;
  lawEl.textContent = `法規依據：《道路交通標誌標線號誌設置規則》${target.lawRef}`;
  stageEl.innerHTML = `<div style="width:130px; height:175px; display:grid; place-items:center;">${target.svg}</div>`;

  document.querySelectorAll("#simButtonGroup button").forEach((btn) => {
    const isSelected = btn.dataset.sim === simKey;
    btn.classList.toggle("btn-yellow", isSelected);
    btn.classList.toggle("btn-blue", !isSelected);
  });
}

function updateLeftTurnSimulator(ltKey) {
  const data = LEFT_TURN_SCENARIOS[ltKey] || LEFT_TURN_SCENARIOS.straight_arrow_only;
  const stage = document.getElementById("ltVisualStage");
  const box = document.getElementById("ltExplainBox");
  if (!stage || !box) return;

  stage.innerHTML = data.svg;
  box.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.detail}</p>
    <div class="lt-rule-tag">📘 ${data.lawTag}</div>
  `;

  document.querySelectorAll("#ltScenarioBtns button").forEach((btn) => {
    const isSel = btn.dataset.lt === ltKey;
    btn.classList.toggle("btn-yellow", isSel);
    btn.classList.toggle("btn-blue", !isSel);
  });
}

function openItemDetailModal(type, id) {
  const item = SIGNS_CATALOG.find((s) => s.id === id);
  if (!item) return;

  const modal = document.getElementById("detailModal");
  const content = document.getElementById("detailModalContent");
  content.innerHTML = `
    <div class="modal-head">
      <div class="modal-svg-large">${item.svg}</div>
      <div>
        <span class="cat-badge cat-${item.category}">${item.categoryName}</span>
        <h3 id="modalItemTitle" style="font-size:1.38rem; font-weight:900; margin-top:6px;">${item.name}</h3>
        <span class="muted-text" style="font-size:0.86rem; font-weight:800;">交通部${item.lawRef}</span>
      </div>
    </div>
    <div class="modal-info-block">
      <h4>📖 標誌代表意思</h4>
      <p>${item.meaning}</p>
    </div>
    <div class="modal-info-block">
      <h4>🚗 實際用途與駕駛注意事項</h4>
      <p>${item.usage}</p>
    </div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

/* ============================================================================
   七、互動闖關遊戲引擎（區分機車題庫與汽車題庫）
   ============================================================================ */

let gameSession = {
  mode: "official_exam",
  vehicle: "scooter",
  questions: [],
  index: 0,
  score: 0,
  correctCount: 0,
  answeredCount: 0,
  combo: 0,
  sessionWrongIds: [],
  locked: false,
  timerId: null,
  timeLeft: 60
};

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGameMode(mode, customQuestionList = null) {
  if (gameSession.timerId) {
    clearInterval(gameSession.timerId);
    gameSession.timerId = null;
  }

  const vehicle = selectedVehicleBank;
  const selectedTopic = document.getElementById("gameTopicSelect")?.value || "all";
  const desiredCount = parseInt(document.getElementById("gameQuestionCountSelect")?.value || "10", 10);

  let questionList = [];

  if (customQuestionList) {
    questionList = [...customQuestionList];
  } else if (mode === "meaning_to_pic" || mode === "true_false") {
    let vPool = VISUAL_CHALLENGE_BANK.filter(v => v.vehicles.includes(vehicle));
    if (vPool.length < 4) vPool = [...VISUAL_CHALLENGE_BANK];
    questionList = shuffleList(vPool).slice(0, Math.min(desiredCount, vPool.length));
  } else {
    let pool = OFFICIAL_EXAM_BANK.filter(q => q.vehicle === vehicle);
    if (selectedTopic !== "all") {
      const topicFiltered = pool.filter(q => q.category === selectedTopic);
      if (topicFiltered.length > 0) pool = topicFiltered;
    }
    questionList =
      mode === "timed"
        ? shuffleList([...pool, ...shuffleList(pool)])
        : shuffleList(pool).slice(0, Math.min(desiredCount, pool.length));
  }

  gameSession = {
    mode,
    vehicle,
    questions: questionList,
    index: 0,
    score: 0,
    correctCount: 0,
    answeredCount: 0,
    combo: 0,
    sessionWrongIds: [],
    locked: false,
    timerId: null,
    timeLeft: 60
  };

  const modeNames = {
    official_exam: "模式 A：交通部筆試模擬",
    meaning_to_pic: "模式 B：看意思找圖示",
    true_false: "模式 C：真假辨識挑戰",
    timed: "模式 D：60 秒限時挑戰",
    wrong_review: "📝 官方錯題專項重練"
  };

  document.getElementById("hudVehicleLabel").textContent = vehicle === "car" ? "🚗 汽車正式題庫" : "🛵 機車正式題庫";
  document.getElementById("hudModeLabel").textContent = modeNames[mode] || "互動闖關";
  document.getElementById("hudSessionScore").textContent = "0";

  const timerBox = document.getElementById("hudTimerBox");
  if (mode === "timed") {
    timerBox.classList.remove("hidden");
    document.getElementById("hudTimeLeft").textContent = "60";
    gameSession.timerId = setInterval(() => {
      gameSession.timeLeft -= 1;
      document.getElementById("hudTimeLeft").textContent = String(gameSession.timeLeft);
      if (gameSession.timeLeft <= 0) {
        clearInterval(gameSession.timerId);
        gameSession.timerId = null;
        showToast("⏰ 時間到！正在結算你的挑戰成績...");
        finishGameSession();
      }
    }, 1000);
  } else {
    timerBox.classList.add("hidden");
  }

  document.getElementById("gameMenuArea").classList.add("hidden");
  document.getElementById("gameSummaryArea").classList.add("hidden");
  document.getElementById("gamePlayArea").classList.remove("hidden");

  renderCurrentGameQuestion();
}

function renderCurrentGameQuestion() {
  if (gameSession.index >= gameSession.questions.length) {
    if (gameSession.mode === "timed") {
      const more = OFFICIAL_EXAM_BANK.filter(q => q.vehicle === gameSession.vehicle);
      gameSession.questions.push(...shuffleList(more));
    } else {
      finishGameSession();
      return;
    }
  }

  gameSession.locked = false;
  const q = gameSession.questions[gameSession.index];
  const renderArea = document.getElementById("questionRenderArea");
  const fbArea = document.getElementById("answerFeedbackArea");
  fbArea.classList.add("hidden");
  fbArea.classList.remove("fb-pass", "fb-fail");

  if (gameSession.mode === "timed") {
    document.getElementById("hudProgressText").textContent = `已作答 ${gameSession.answeredCount} 題（連對 ${gameSession.combo} 題）`;
    document.getElementById("gameProgressBar").style.width = `${Math.max(0, (gameSession.timeLeft / 60) * 100)}%`;
  } else {
    const total = gameSession.questions.length;
    const current = gameSession.index + 1;
    document.getElementById("hudProgressText").textContent = `第 ${current} / ${total} 題`;
    document.getElementById("gameProgressBar").style.width = `${Math.round((current / total) * 100)}%`;
  }

  if (gameSession.mode === "meaning_to_pic") {
    const distractors = shuffleList(VISUAL_CHALLENGE_BANK.filter(item => item.id !== q.id)).slice(0, 3);
    const picChoices = shuffleList([
      { item: q, isCorrect: true },
      ...distractors.map(d => ({ item: d, isCorrect: false }))
    ]);

    renderArea.innerHTML = `
      <div class="tf-statement-box">
        <span class="muted-text" style="display:block; font-size:0.86rem; font-weight:800; margin-bottom:4px;">請根據下列交通規則找出對應的標準圖示：</span>
        「${q.promptMeaning}」
      </div>
      <div class="pic-options-grid">
        ${picChoices
          .map(
            (pc, idx) => `
          <button type="button" class="pic-choice-btn" data-correct="${pc.isCorrect}" aria-label="圖片選項 ${idx + 1}">
            <div class="pic-choice-svg">${pc.item.svg}</div>
            <span style="font-size:0.86rem; font-weight:900;">選項 (${idx + 1})</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    renderArea.querySelectorAll(".pic-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isCorrect = btn.dataset.correct === "true";
        renderArea.querySelectorAll(".pic-choice-btn").forEach((b) => {
          b.disabled = true;
          if (b.dataset.correct === "true") b.classList.add("is-correct");
          else if (b === btn && !isCorrect) b.classList.add("is-wrong");
        });
        submitGameAnswer(q, isCorrect, q.title, q.lawRef);
      });
    });
  } else if (gameSession.mode === "true_false") {
    const visualClass =
      q.visualType === "marking" ? "q-visual-center is-marking" : q.visualType === "signal" ? "q-visual-center is-signal" : "q-visual-center";

    renderArea.innerHTML = `
      <div class="${visualClass}">${q.svg}</div>
      <div class="tf-statement-box">
        <span class="muted-text" style="display:block; font-size:0.86rem; font-weight:800; margin-bottom:4px;">請判斷圖示與下列法規說明是否相符：</span>
        「${q.tfStatement}」
      </div>
      <div class="tf-buttons-row">
        <button type="button" class="btn btn-yellow tf-btn" data-tf="true">⭕ 正確（完全相符）</button>
        <button type="button" class="btn btn-danger tf-btn" data-tf="false">❌ 錯誤（說明有誤）</button>
      </div>
    `;

    renderArea.querySelectorAll(".tf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const userSaidTrue = btn.dataset.tf === "true";
        const isCorrect = userSaidTrue === q.tfIsTrue;
        renderArea.querySelectorAll(".tf-btn").forEach((b) => {
          b.disabled = true;
          const btnVal = b.dataset.tf === "true";
          if (btnVal === q.tfIsTrue) {
            b.style.background = "var(--grass-green)";
            b.style.color = "var(--ink)";
          } else if (b === btn && !isCorrect) {
            b.style.background = "var(--alert-red)";
            b.style.color = "#fff";
          }
        });
        submitGameAnswer(q, isCorrect, q.title, q.lawRef);
      });
    });
  } else {
    const hasSvg = Boolean(q.svg);
    const isMarkingSvg = q.svg && q.svg.includes('viewBox="0 0 280 120"');
    const isSignalSvg = q.svg && (q.svg.includes('viewBox="0 0 70 110"') || q.svg.includes('viewBox="0 0 110 70"'));
    const visualClass = isMarkingSvg
      ? "q-visual-center is-marking"
      : isSignalSvg
      ? "q-visual-center is-signal"
      : "q-visual-center";

    renderArea.innerHTML = `
      <div><span class="q-source-chip">📋 ${q.sourceLabel || "交通部官方題庫"}</span></div>
      ${hasSvg ? `<div class="${visualClass}">${q.svg}</div>` : ""}
      <h3 class="q-prompt-title">${q.question}</h3>
      <div class="official-options-list">
        ${q.options
          .map(
            (optText, idx) => `
          <button type="button" class="opt-choice-btn" data-opt-idx="${idx}">
            <span class="opt-key">(${idx + 1})</span>
            <span>${optText}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    renderArea.querySelectorAll(".opt-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenIdx = parseInt(btn.dataset.optIdx, 10);
        const isCorrect = chosenIdx === q.answer;
        renderArea.querySelectorAll(".opt-choice-btn").forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("is-correct");
          else if (idx === chosenIdx && !isCorrect) b.classList.add("is-wrong");
        });
        const rightAnswerLabel = `(${q.answer + 1}) ${q.options[q.answer]}`;
        submitGameAnswer(q, isCorrect, rightAnswerLabel, q.sourceLabel || "交通部公路局官方題庫");
      });
    });
  }
}

function submitGameAnswer(q, isCorrect, correctAnswerText, lawSourceText) {
  if (gameSession.locked) return;
  gameSession.locked = true;
  gameSession.answeredCount += 1;

  const fbArea = document.getElementById("answerFeedbackArea");
  const headline = document.getElementById("fbResultHeadline");
  const deltaEl = document.getElementById("fbPointDelta");
  const expText = document.getElementById("fbExplanationText");
  const lawEl = document.getElementById("fbLawCitation");
  const nextBtn = document.getElementById("nextGameQuestionBtn");

  fbArea.classList.remove("hidden", "fb-pass", "fb-fail");

  if (isCorrect) {
    gameSession.correctCount += 1;
    gameSession.combo += 1;
    const bonus = gameSession.mode === "timed" && gameSession.combo >= 3 ? 5 : 0;
    const gained = 15 + bonus;
    gameSession.score += gained;

    if (userRecords.wrongQuestionIds.includes(q.id)) {
      userRecords.wrongQuestionIds = userRecords.wrongQuestionIds.filter((id) => id !== q.id);
      userRecords.fixedWrongCount += 1;
    }

    fbArea.classList.add("fb-pass");
    headline.textContent = bonus > 0 ? `🔥 Woo-hoo! 連續答對 ${gameSession.combo} 題！` : "✅ Woo-hoo! 答對了！完全正確！";
    deltaEl.textContent = `+${gained} 分`;
  } else {
    gameSession.combo = 0;
    if (!gameSession.sessionWrongIds.includes(q.id)) {
      gameSession.sessionWrongIds.push(q.id);
    }
    if (OFFICIAL_EXAM_BANK.some(item => item.id === q.id) && !userRecords.wrongQuestionIds.includes(q.id)) {
      userRecords.wrongQuestionIds.push(q.id);
    }

    fbArea.classList.add("fb-fail");
    headline.textContent = `❌ D'oh! 答錯囉！正確答案：${correctAnswerText}`;
    deltaEl.textContent = "+0 分（已加入錯題本）";
  }

  document.getElementById("hudSessionScore").textContent = String(gameSession.score);
  expText.textContent = q.explanation;
  lawEl.textContent = `出處依據：${lawSourceText}`;

  const isLastNormal = gameSession.mode !== "timed" && gameSession.index >= gameSession.questions.length - 1;
  nextBtn.textContent = isLastNormal ? "查看本局成績結算 🏆" : "下一題 →";

  fbArea.classList.remove("hidden");
  saveRecords();
}

function finishGameSession() {
  if (gameSession.timerId) {
    clearInterval(gameSession.timerId);
    gameSession.timerId = null;
  }

  const answered = gameSession.answeredCount;
  const correct = gameSession.correctCount;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  if (answered > 0) {
    userRecords.completedQuizzes += 1;
    userRecords.totalAnswered += answered;
    userRecords.totalCorrect += correct;
    userRecords.totalScore += gameSession.score;
    if (accuracy > userRecords.bestAccuracy) {
      userRecords.bestAccuracy = accuracy;
    }
    if (gameSession.mode === "timed" && correct > userRecords.timedBestCorrect) {
      userRecords.timedBestCorrect = correct;
    }
  }
  saveRecords();

  document.getElementById("gamePlayArea").classList.add("hidden");
  document.getElementById("gameSummaryArea").classList.remove("hidden");

  document.getElementById("sumCorrect").textContent = `${correct} / ${answered} 題`;
  document.getElementById("sumAccuracy").textContent = `${accuracy}%`;
  document.getElementById("sumPoints").textContent = `+${gameSession.score} 分`;

  const emojiEl = document.getElementById("summaryEmoji");
  const titleEl = document.getElementById("summaryTitle");
  const subEl = document.getElementById("summarySubtitle");

  if (accuracy >= 85) {
    emojiEl.textContent = "🏆";
    titleEl.textContent = "Woo-hoo! 滿分級考照達人！";
    subEl.textContent = "已超越交通部筆試 85 分及格門檻，上路安全百分百！";
  } else if (accuracy >= 60) {
    emojiEl.textContent = "🍩";
    titleEl.textContent = "表現不錯！獎勵一顆粉紅甜甜圈！";
    subEl.textContent = "答錯的題目已自動收錄至「錯題本」，隨時可以針對弱點複習。";
  } else {
    emojiEl.textContent = "📘";
    titleEl.textContent = "D'oh! 距離 85 分及格還差一點！";
    subEl.textContent = "建議先逛逛「標誌圖鑑」或重練錯題，再回來挑戰一次！";
  }

  const practiceWrongBtn = document.getElementById("practiceWrongNowBtn");
  const wrongOfficialInSession = OFFICIAL_EXAM_BANK.filter(q => gameSession.sessionWrongIds.includes(q.id));
  if (wrongOfficialInSession.length > 0) {
    practiceWrongBtn.classList.remove("hidden");
    practiceWrongBtn.textContent = `📝 立即重練本局錯題（${wrongOfficialInSession.length} 題）`;
  } else {
    practiceWrongBtn.classList.add("hidden");
  }
}

/* ============================================================================
   八、學習紀錄與成就頁面渲染
   ============================================================================ */

function getUnlockedBadgesSet() {
  const set = new Set();
  if (userRecords.completedQuizzes >= 1) set.add("badge_first_try");
  if (userRecords.bestAccuracy >= 85) set.add("badge_sharp_eye");
  if (userRecords.timedBestCorrect >= 5) set.add("badge_speedster");
  if (userRecords.fixedWrongCount >= 1) set.add("badge_fixer");
  if (userRecords.totalScore >= 300) set.add("badge_points_300");
  if (userRecords.totalScore >= 800) set.add("badge_master_800");
  return set;
}

function renderRecordsPage() {
  const recScore = document.getElementById("recScore");
  if (!recScore) return;

  recScore.textContent = `${userRecords.totalScore} 分`;
  document.getElementById("recSessions").textContent = `${userRecords.completedQuizzes} 局`;
  const acc =
    userRecords.totalAnswered > 0
      ? Math.round((userRecords.totalCorrect / userRecords.totalAnswered) * 100)
      : 0;
  document.getElementById("recAccuracy").textContent =
    userRecords.totalAnswered > 0 ? `${acc}%` : "0%";
  document.getElementById("recWrongCount").textContent = `${userRecords.wrongQuestionIds.length} 題`;

  const unlocked = getUnlockedBadgesSet();
  const badgesWall = document.getElementById("badgesWall");
  badgesWall.innerHTML = BADGES_LIST.map((b) => {
    const isOpen = unlocked.has(b.id);
    return `
      <div class="badge-item ${isOpen ? "unlocked" : ""}">
        <div class="badge-circle">${isOpen ? b.icon : "🔒"}</div>
        <div>
          <h4 style="font-weight:900;">${b.title}</h4>
          <p class="muted-text" style="font-size:0.84rem;">${b.desc}</p>
          <span class="badge-tag">${isOpen ? "✨ 已解鎖成就" : "尚未獲得"}</span>
        </div>
      </div>
    `;
  }).join("");

  const wrongContainer = document.getElementById("wrongQuestionsContainer");
  const wrongItems = OFFICIAL_EXAM_BANK.filter((q) => userRecords.wrongQuestionIds.includes(q.id));

  if (wrongItems.length === 0) {
    wrongContainer.innerHTML = `<div style="grid-column:1/-1; padding:18px; background:#FEF9C3; border:3px solid #111827; border-radius:14px; text-align:center; font-weight:800;">🎉 目前沒有待複習的錯題！繼續保持滿分紀錄吧！</div>`;
  } else {
    wrongContainer.innerHTML = wrongItems
      .map(
        (item) => `
        <div class="wrong-item-card">
          ${item.svg ? `<div class="wrong-mini-svg">${item.svg}</div>` : ""}
          <div style="flex:1;">
            <span class="vehicle-pill-tag ${item.vehicle === "car" ? "tag-pink" : "tag-yellow"}" style="margin-bottom:6px;">
              ${item.vehicle === "car" ? "🚗 汽車題庫" : "🛵 機車題庫"}
            </span>
            <div style="font-size:0.96rem; font-weight:900; margin-bottom:4px;">${item.question}</div>
            <div style="color:#15803D; font-size:0.88rem; font-weight:800; margin-bottom:4px;">
              ✔ 正解：(${item.answer + 1}) ${item.options[item.answer]}
            </div>
            <p class="muted-text" style="font-size:0.84rem; margin-bottom:8px;">${item.explanation}</p>
            <button type="button" class="btn btn-sm btn-yellow" data-repractice-id="${item.id}">單題重新練習 →</button>
          </div>
        </div>
      `
      )
      .join("");

    wrongContainer.querySelectorAll("[data-repractice-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = OFFICIAL_EXAM_BANK.find((q) => q.id === btn.dataset.repracticeId);
        if (target) {
          selectedVehicleBank = target.vehicle;
          navigateTo("game");
          startGameMode("wrong_review", [target]);
        }
      });
    });
  }
}

/* ============================================================================
   九、初始化所有按鈕與事件監聽
   ============================================================================ */

function initApp() {
  if (window.__appInitialized) return;
  window.__appInitialized = true;

  document.addEventListener("click", (e) => {
    const pageTrigger = e.target.closest("[data-page]");
    if (pageTrigger) {
      e.preventDefault();
      navigateTo(pageTrigger.dataset.page);
      return;
    }
    const gotoTrigger = e.target.closest("[data-goto]");
    if (gotoTrigger) {
      e.preventDefault();
      navigateTo(gotoTrigger.dataset.goto);
    }
  });

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.getElementById("resetAllBtn")?.addEventListener("click", () => {
    if (confirm("確定要清除所有積分、測驗次數與錯題本紀錄嗎？")) {
      userRecords = JSON.parse(JSON.stringify(DEFAULT_RECORDS));
      saveRecords();
      showToast("🔄 已重置所有學習紀錄");
    }
  });

  document.querySelectorAll("#signCategoryPills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#signCategoryPills .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      signFilterCategory = btn.dataset.cat;
      renderSignsCatalog();
    });
  });

  document.getElementById("signSearchInput")?.addEventListener("input", (e) => {
    signSearchKeyword = e.target.value;
    renderSignsCatalog();
  });

  document.querySelectorAll("#markingFilterPills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#markingFilterPills .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      markingFilterCategory = btn.dataset.mcat;
      renderMarkingsCatalog();
    });
  });

  document.querySelectorAll("#simButtonGroup button").forEach((btn) => {
    btn.addEventListener("click", () => updateSignalSimulator(btn.dataset.sim));
  });
  updateSignalSimulator("green");

  // 初始化 4～5 燈左轉號誌＋延伸線模擬器
  document.querySelectorAll("#ltScenarioBtns button").forEach((btn) => {
    btn.addEventListener("click", () => updateLeftTurnSimulator(btn.dataset.lt));
  });
  updateLeftTurnSimulator("with_waiting_box");

  const detailModal = document.getElementById("detailModal");
  document.getElementById("closeDetailModal")?.addEventListener("click", () => {
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
  });
  detailModal?.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      detailModal.classList.remove("open");
      detailModal.setAttribute("aria-hidden", "true");
    }
  });

  document.querySelectorAll("#vehicleSelectorGrid .vehicle-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#vehicleSelectorGrid .vehicle-card-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedVehicleBank = btn.dataset.vehicle;
      showToast(selectedVehicleBank === "car" ? "🚗 已切換至「汽車駕照正式題庫」" : "🛵 已切換至「機車駕照正式題庫」");
    });
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => startGameMode(btn.dataset.mode));
  });

  document.getElementById("nextGameQuestionBtn")?.addEventListener("click", () => {
    gameSession.index += 1;
    renderCurrentGameQuestion();
  });

  document.getElementById("quitGameBtn")?.addEventListener("click", () => {
    if (gameSession.timerId) {
      clearInterval(gameSession.timerId);
      gameSession.timerId = null;
    }
    document.getElementById("gamePlayArea").classList.add("hidden");
    document.getElementById("gameMenuArea").classList.remove("hidden");
  });

  document.getElementById("playAgainBtn")?.addEventListener("click", () => {
    startGameMode(gameSession.mode);
  });

  document.getElementById("practiceWrongNowBtn")?.addEventListener("click", () => {
    const list = OFFICIAL_EXAM_BANK.filter((q) => gameSession.sessionWrongIds.includes(q.id));
    if (list.length > 0) startGameMode("wrong_review", list);
  });

  document.getElementById("backToModesBtn")?.addEventListener("click", () => {
    document.getElementById("gameSummaryArea").classList.add("hidden");
    document.getElementById("gameMenuArea").classList.remove("hidden");
  });

  document.getElementById("startWrongPracticeBtn")?.addEventListener("click", () => {
    const list = OFFICIAL_EXAM_BANK.filter((q) => userRecords.wrongQuestionIds.includes(q.id));
    if (list.length === 0) {
      showToast("🎉 目前沒有任何答錯的題目需要重練！");
      return;
    }
    navigateTo("game");
    startGameMode("wrong_review", list);
  });

  document.getElementById("clearWrongListBtn")?.addEventListener("click", () => {
    if (userRecords.wrongQuestionIds.length === 0) return;
    if (confirm("確定要清空錯題本清單嗎？")) {
      userRecords.wrongQuestionIds = [];
      saveRecords();
      showToast("已清空錯題本");
    }
  });

  syncAllDisplays();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
