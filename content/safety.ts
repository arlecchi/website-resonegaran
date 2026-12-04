// Page 05 — Health & Safety.
// `en` = English, `id` = Bahasa Indonesia. Both must have the same fields.
// Formatting: "\n" = line break, "*word*" = coloured italic. (See TRANSLATING.md)
//
// Source of truth: Resonegaran_Health_Safety_Guide_Master_Database_v3_Crosschecked (online cross-check 29 Nov 2026).
// Rules from the integration brief — keep them when editing:
//   • Keep emergency numbers separate from information / registration / pharmacy-order numbers.
//   • Don't call Puskesmas Gondokusuman II a 24-hour emergency department.
//   • Don't label PHARM 24 Waringin as 24 hours until the branch confirms it.
//   • Don't show a phone number for Rumah Sehat & Apotek UGM until the pharmacy contact is confirmed.
//   • Mark hours that come only from business listings with `confirmHours: true`.

import { defineContent } from "@/lib/i18n"

// ---------------------------------------------------------------------------
// DATA — names, addresses, numbers and links. These are the same in both languages.
// ---------------------------------------------------------------------------

/** Last time the directory was checked against its sources. Update it whenever you re-check. */
export const LAST_REVIEWED = "2026-11-29"

/** Google My Maps with the two HSE layers (Healthcare Facilities & Pharmacies, Emergency & Public Assistance). */
export const HSE_MAP = {
  embed: "https://www.google.com/maps/d/embed?mid=1BmtB7v3a6I0oc2ldfJFod8wivomAHeU&ehbc=2E312F",
  open: "https://www.google.com/maps/d/viewer?mid=1BmtB7v3a6I0oc2ldfJFod8wivomAHeU",
}

/** Instagram posts from @kastaraya shown on the page. Add or remove post codes (the part after /p/ in the link). */
// Order = grid order, left to right then top to bottom (3 per row on wide screens).
export const INSTAGRAM_POSTS = [
  "DgBrwwCkwIW", "DgBrHq_E0VW", "DgBqibQk8rn", // top row
  "Df_IHAEEwkn", "Df_HiXWE2em", "Df_CUOWTiqX", // bottom row
]
export const INSTAGRAM_PROFILE = "https://www.instagram.com/kastaraya"

export type FacilityCategory = "puskesmas" | "hospital" | "clinic" | "pharmacy"

/**
 * What a phone number is for. The visible label for each kind is in `contactLabels` below.
 * Kinds ending in "Wa" open WhatsApp; everything else is tap-to-call.
 */
export type ContactKind =
  | "emergency"
  | "phone"
  | "info"
  | "registration"
  | "registrationWa"
  | "customerService"
  | "store"
  | "branchWa"
  | "listing"
  | "orderWa"
  | "doctorWa"

export type FacilityId =
  | "puskesmas-gk2"
  | "puskesmas-gk1"
  | "panti-rapih"
  | "bethesda"
  | "yap"
  | "rumah-sehat-ugm"
  | "watsons-galeria"
  | "pharm24-waringin"
  | "pangastuti"

type Facility = {
  id: FacilityId
  name: string
  category: FacilityCategory
  address: string
  contacts: { kind: ContactKind; number: string }[]
  /** true = hours come from a business listing only, so the page shows a "please confirm" tag. */
  confirmHours?: boolean
  sources: string[]
}

export const facilities: Facility[] = [
  {
    id: "puskesmas-gk2",
    name: "Puskesmas Gondokusuman II",
    category: "puskesmas",
    address: "Jl. Prof. Dr. Sardjito No.22, RT 17/RW 4, Terban, Gondokusuman, Yogyakarta 55223",
    contacts: [{ kind: "phone", number: "(0274) 548933" }],
    sources: [
      "https://gondokusuman2pusk.jogjakota.go.id/page/index/hubungi-kami",
      "https://gondokusuman2pusk.jogjakota.go.id/page/index/daftar-layanan",
    ],
  },
  {
    id: "puskesmas-gk1",
    name: "Puskesmas Gondokusuman I",
    category: "puskesmas",
    address: "Jl. Tunjung No.1, Baciro, Gondokusuman, Yogyakarta 55225",
    contacts: [
      { kind: "phone", number: "(0274) 555226" },
      { kind: "customerService", number: "0818-0399-9678" },
    ],
    sources: [
      "https://gondokusuman1pusk.jogjakota.go.id/page/index/hubungi-kami",
      "https://gondokusuman1pusk.jogjakota.go.id/page/index/daftar-layanan",
    ],
  },
  {
    id: "panti-rapih",
    name: "RS Panti Rapih",
    category: "hospital",
    address: "Jl. Cik Di Tiro No.30, Terban, Gondokusuman, Yogyakarta 55223",
    contacts: [
      { kind: "emergency", number: "(0274) 514014" },
      { kind: "info", number: "(0274) 563333" },
      { kind: "registration", number: "(0274) 514004" },
      { kind: "registrationWa", number: "0899-1888-799" },
    ],
    sources: ["https://rspantirapih.com/kontak.html"],
  },
  {
    id: "bethesda",
    name: "RS Bethesda Yogyakarta",
    category: "hospital",
    address: "Jl. Jend. Sudirman No.70, Kotabaru, Gondokusuman, Yogyakarta 55224",
    contacts: [
      { kind: "emergency", number: "(0274) 586708" },
      { kind: "info", number: "(0274) 586688" },
      { kind: "info", number: "(0274) 562246" },
    ],
    sources: [
      "https://www.bethesda.or.id/kontak-kami.html",
      "https://www.bethesda.or.id/read/508/in/hari-kesehatan-nasional-2026-rs-bethesda-yogyakarta-komitmen-wujudkan-%26quotsehat-untuk-semua%26quot.html",
    ],
  },
  {
    id: "yap",
    name: "RS Mata Dr. YAP",
    category: "hospital",
    address: "Jl. Cik Di Tiro No.5, Terban, Gondokusuman, Yogyakarta 55223",
    contacts: [
      { kind: "emergency", number: "(0274) 584423" },
      { kind: "info", number: "(0274) 544744" },
      { kind: "registrationWa", number: "0811-2700-7771" },
    ],
    sources: [
      "https://app.yap.or.id/mobile/index.php?page=kontak",
      "https://keslan.kemkes.go.id/rumahsakit/profile/UUVQRkpraWo3QmU1UFFjQWI0RjF5UT09",
    ],
  },
  {
    id: "rumah-sehat-ugm",
    name: "Rumah Sehat & Apotek UGM",
    category: "clinic",
    address: "Jl. Prof. Dr. Sardjito No.25, Terban, Gondokusuman, Yogyakarta 55223",
    contacts: [], // pharmacy number not confirmed yet after the move to RSA UGM — see the brief
    sources: [
      "https://ugm.ac.id/id/berita/rumah-sehat-apotek-ugm-hadirkan-layanan-kesehatan-24-jam/",
      "https://keslan.kemkes.go.id/klinik/profile/a29LZjZqOEdkazlqb25zZTEySkV4QT09",
    ],
  },
  {
    id: "watsons-galeria",
    name: "Watsons Apotek Galeria Jogja",
    category: "pharmacy",
    address: "Galeria Mall GF, Jl. Jend. Sudirman No.99–101, Terban, Gondokusuman, Yogyakarta 55223",
    contacts: [{ kind: "store", number: "(0819) 9300-0930" }],
    sources: ["https://www.watsons.co.id/id/store/wtcid_94_ID"],
  },
  {
    id: "pharm24-waringin",
    name: "PHARM 24 Waringin",
    category: "pharmacy",
    address: "Jl. Dr. Sutomo No.2, Baciro, Gondokusuman, Yogyakarta 55211",
    contacts: [
      { kind: "branchWa", number: "0878-3810-5254" },
      { kind: "listing", number: "0821-3177-1102" },
    ],
    confirmHours: true,
    sources: ["https://linktr.ee/pharm24_official", "https://localindonesia.net/usaha/apotek-pharm-24-waringin-yogyakarta"],
  },
  {
    id: "pangastuti",
    name: "Apotek Pangastuti",
    category: "pharmacy",
    address: "Jl. Supadi No.8, Kotabaru, Gondokusuman, Yogyakarta 55224",
    contacts: [
      { kind: "orderWa", number: "0811-5255-588" },
      { kind: "doctorWa", number: "0895-1022-8484" },
    ],
    confirmHours: true,
    sources: ["https://linktr.ee/apotekpangastuti", "https://localindonesia.net/usaha/apotek-pangastuti-yogyakarta"],
  },
]

export type HotlineId = "general" | "medical" | "ambulance" | "police" | "fire" | "sar"

/** Nationwide short codes, shown as the big emergency cards. `alt` is an extra local number. */
export const hotlines: { id: HotlineId; number: string; alt?: string }[] = [
  { id: "general", number: "112" },
  { id: "medical", number: "119", alt: "(0274) 420118" },
  { id: "ambulance", number: "118" },
  { id: "police", number: "110" },
  { id: "fire", number: "113" },
  { id: "sar", number: "115" },
]

export type LocalServiceId = "polresta" | "damkar" | "damkarKyaiMojo" | "sarJogja" | "pmi"

/** Local offices for public assistance. */
export const localServices: { id: LocalServiceId; name: string; number: string; address?: string; source: string }[] = [
  {
    id: "polresta",
    name: "Polresta Yogyakarta",
    number: "(0274) 543920",
    address: "Jl. Reksobayan No.1, Ngupasan, Gondomanan, Yogyakarta",
    source: "https://jogja.polri.go.id/yogyakarta/kontak-kami/darurat.html",
  },
  {
    id: "damkar",
    name: "Mako Pemadam Kebakaran Kota Yogyakarta",
    number: "(0274) 587101",
    address: "Komplek Balai Kota, Jl. Kenari No.56, Muja Muju, Umbulharjo, Yogyakarta 55165",
    source: "https://tegalrejokec.jogjakota.go.id/detail/index/45581",
  },
  {
    id: "damkarKyaiMojo",
    name: "Pos Pemadam Kebakaran Kyai Mojo",
    number: "(0274) 2922848",
    address: "Jl. Kyai Mojo No.70C, Bener, Tegalrejo, Yogyakarta 55244",
    source: "https://tegalrejokec.jogjakota.go.id/detail/index/45581",
  },
  { id: "sarJogja", name: "SAR Yogyakarta", number: "(0274) 587559", source: "https://dprd-diy.jogjaprov.go.id/telepon-penting/" },
  { id: "pmi", name: "PMI Yogyakarta", number: "(0274) 372176", source: "https://dprd-diy.jogjaprov.go.id/telepon-penting/" },
]

/** Listed in "Sources & updates" at the bottom of the page. */
export const sourceLinks: { label: string; url: string }[] = [
  { label: "DPRD DIY — Telepon penting", url: "https://dprd-diy.jogjaprov.go.id/telepon-penting/" },
  { label: "Polresta Yogyakarta — Kontak darurat", url: "https://jogja.polri.go.id/yogyakarta/kontak-kami/darurat.html" },
  { label: "Pemkot Yogyakarta — Damkar", url: "https://tegalrejokec.jogjakota.go.id/detail/index/45581" },
  ...facilities.flatMap((f) => f.sources.map((url, i) => ({ label: f.sources.length > 1 ? `${f.name} (${i + 1})` : f.name, url }))),
  { label: "Dinkes Kota Yogyakarta — Data izin faskes", url: "https://ssfk.jogjakota.go.id/data/" },
]

// ---------------------------------------------------------------------------
// TEXT — translate here.
// Keep it short: the page shows a one-line `summary` on each card, and the rest only
// appears when a visitor opens "Details".
// ---------------------------------------------------------------------------

export const safety = defineContent({
  en: {
    kicker: "HEALTH & SAFETY",
    title: "Travel with care.\n*Know where to get help.*",
    lead: "Healthcare, pharmacies, and emergency contacts around Resonegaran — in one place.",

    // Quick actions — jump links just under the page title
    quickLabel: "Jump to",
    quick: {
      map: { title: "Map", text: "Health & emergency places" },
      hospital: { title: "Hospitals", text: "24-hour emergency rooms" },
      pharmacy: { title: "Pharmacies", text: "Medicine nearby" },
      guidance: { title: "Visitor tips", text: "Before, during & if unwell" },
    },

    // Emergency banner
    helpEyebrow: "NEED HELP NOW?",
    helpTitle: "Medical emergency? Call 119.",
    helpText: "For any other emergency, call 112. Say your exact location and the nearest landmark.",
    callMedical: "Call 119 · Medical",
    callGeneral: "Call 112 · General",
    moreNumbers: "Other emergency numbers",

    // Map
    mapEyebrow: "MAP",
    mapTitle: "Health & emergency map",

    // Healthcare directory
    directoryEyebrow: "DIRECTORY",
    directoryTitle: "Healthcare directory",
    directoryIntro: "Hospitals, puskesmas, clinics, and pharmacies near the village. Hours can change — call ahead if you can.",
    directoryPick: "Show",
    categories: { puskesmas: "Puskesmas", hospital: "Hospital", clinic: "Clinic", pharmacy: "Pharmacy" },
    details: "Details",
    call: "Call",
    callEmergency: "Call IGD",
    chat: "WhatsApp",
    hoursLabel: "Opening hours",
    contactLabel: "Contacts",
    addressLabel: "Address",
    noteLabel: "Good to know",
    noContact: "Public number still being confirmed.",
    confirmTag: "Confirm hours",
    directions: "Get directions",
    sourceLink: "Source",
    contactLabels: {
      emergency: "Emergency (IGD)",
      phone: "Phone",
      info: "Information",
      registration: "Outpatient registration",
      registrationWa: "Registration (WhatsApp)",
      customerService: "Customer service",
      store: "Store phone",
      branchWa: "Branch WhatsApp",
      listing: "Phone (business listing)",
      orderWa: "Medicine orders (WhatsApp)",
      doctorWa: "Doctor appointments (WhatsApp)",
    },
    facilityText: {
      "puskesmas-gk2": {
        summary: "Mon–Sat mornings",
        area: "Terban",
        desc: "Government primary-care centre for Terban and Kotabaru.",
        hours: ["Registration: Mon–Thu 07.30–12.00, Fri 07.30–10.00, Sat 07.30–11.00", "Service: Mon–Thu 07.30–14.30, Fri 07.30–11.30, Sat 07.30–13.00"],
        note: "Emergency care during service hours only — not 24 hours.",
      },
      "puskesmas-gk1": {
        summary: "Mon–Sat mornings",
        area: "Baciro",
        desc: "Government primary-care centre for Baciro, Klitren, and Demangan.",
        hours: ["Registration: Mon–Thu 07.30–12.00, Fri 07.30–10.00, Sat 07.30–11.00", "Service & pharmacy: Mon–Thu 08.00–14.30, Fri 08.00–11.30, Sat 08.00–13.00"],
        note: "Some clinics keep their own schedules.",
      },
      "panti-rapih": {
        summary: "IGD & ambulance 24 hours",
        area: "Terban",
        desc: "General hospital.",
        hours: ["Emergency (IGD) and ambulance: 24 hours, daily", "Outpatient clinics: by clinic schedule"],
        note: "In an emergency, use the IGD number — registration lines are separate.",
      },
      bethesda: {
        summary: "IGD 24 hours",
        area: "Kotabaru",
        desc: "General hospital.",
        hours: ["Emergency (IGD): 24 hours", "Outpatient clinics: by clinic schedule"],
        note: "In an emergency, use the IGD number, not the information lines.",
      },
      yap: {
        summary: "Eye emergencies 24 hours",
        area: "Terban",
        desc: "Specialist eye hospital.",
        hours: ["Emergency: 24 hours, daily", "Phone & WhatsApp registration: 08.00–15.00"],
        note: "WhatsApp is for registration only, not emergencies.",
      },
      "rumah-sehat-ugm": {
        summary: "Doctor & pharmacy 24 hours",
        area: "Terban",
        desc: "Primary clinic and pharmacy, managed by Rumah Sakit Akademik UGM.",
        hours: ["General practice & pharmacy: 24 hours, daily", "Dental clinic: own schedule"],
        note: "The pharmacy’s phone number is being confirmed after a management change.",
      },
      "watsons-galeria": {
        summary: "Pharmacy 10.00–19.00 daily",
        area: "Galeria Mall",
        desc: "Watsons store with a pharmacy counter on the ground floor.",
        hours: ["Pharmacy counter: 10.00–19.00, daily", "The store stays open later, the pharmacy does not"],
        note: "",
      },
      "pharm24-waringin": {
        summary: "Hours not yet confirmed",
        area: "Baciro",
        desc: "Neighbourhood pharmacy.",
        hours: ["Not yet confirmed — a listing says 24 hours, so check with the branch first"],
        note: "Two numbers appear in different sources; the WhatsApp is linked from the official PHARM 24 page.",
      },
      pangastuti: {
        summary: "Mon–Sat 09.00–21.00",
        area: "Kotabaru",
        desc: "Community pharmacy with medicine orders and doctor appointments.",
        hours: ["Mon–Sat 09.00–21.00", "Sunday: closed"],
        note: "Use the medicine-orders WhatsApp to buy medicine; the other number is for doctor appointments.",
      },
    },

    // Emergency numbers (inside the emergency banner)
    hotlines: {
      general: { name: "General emergency", desc: "Police, fire, or medical" },
      medical: { name: "Medical (PSC 119 YES)", desc: "Collapse, injury, breathing" },
      ambulance: { name: "Ambulance", desc: "Request an ambulance" },
      police: { name: "Police", desc: "Crime or accidents" },
      fire: { name: "Fire & rescue", desc: "Fire or people trapped" },
      sar: { name: "Search & rescue", desc: "Missing people, disasters" },
    },
    localTitle: "Local offices",
    localServices: {
      polresta: "City police",
      damkar: "City fire & rescue HQ",
      damkarKyaiMojo: "Fire & rescue post, Tegalrejo",
      sarJogja: "Search & rescue office",
      pmi: "Indonesian Red Cross",
    },

    mapIntro: "Hospitals, puskesmas, pharmacies, police, and fire stations on one map.",
    mapIframeTitle: "Health & safety map around Resonegaran",
    mapOpen: "Open full map",

    // Visitor guidance
    guidanceEyebrow: "VISITOR GUIDANCE",
    guidanceTitle: "Stay well on your visit",
    tips: [
      { title: "Before you go", text: "Plan your route, bring water and any personal medication, check the weather, and tell your guide about mobility or health needs." },
      { title: "While exploring", text: "Stick to the agreed route, watch for traffic, keep your hands clean, drink safe water, and rest in the shade." },
      { title: "If you feel unwell", text: "Stop, tell your guide or host, move somewhere cool and safe, and get medical advice. For severe symptoms, call 119." },
    ],

    // Heat safety
    heatEyebrow: "STAY COOL",
    heatTitle: "Yogyakarta gets hot.",
    heatText: "Drink regularly, slow down at midday, and rest in the shade.",
    heatSignsLabel: "Stop and cool down if you notice",
    heatSigns: ["Dizziness", "Weakness", "Headache", "Nausea"],
    heatDanger: "Confusion, collapse, or fainting is an emergency — call 119 and start cooling the person.",

    // Instagram posts
    instagramEyebrow: "FROM OUR INSTAGRAM",
    instagramTitle: "Health & safety updates",
    instagramIntro: "Posts from @kastaraya about staying healthy and safe in Kampung Wisata Terban.",
    instagramOpen: "Follow @kastaraya",
    instagramPost: "Instagram post",

    // Footer of the page
    sourcesTitle: "Sources & updates",
    sourcesLastReviewed: "Last reviewed",
    sourcesText: "Checked online against official websites and government directories. On-site checks are still in progress, so numbers and hours may change. Spotted something out of date? Let your host know.",
    notice: "This guide is for visitor information only — not medical advice or a substitute for professional care.",
  },
  id: {
    kicker: "KESEHATAN & KESELAMATAN",
    title: "Jelajahi dengan peduli.\n*Ketahui akses bantuan.*",
    lead: "Fasilitas kesehatan, apotek, dan kontak darurat di sekitar Resonegaran — dalam satu tempat.",

    quickLabel: "Langsung ke",
    quick: {
      map: { title: "Peta", text: "Lokasi kesehatan & darurat" },
      hospital: { title: "Rumah sakit", text: "IGD 24 jam" },
      pharmacy: { title: "Apotek", text: "Obat di sekitar" },
      guidance: { title: "Tips pengunjung", text: "Sebelum, selama & saat sakit" },
    },

    helpEyebrow: "BUTUH BANTUAN DARURAT?",
    helpTitle: "Darurat medis? Hubungi 119.",
    helpText: "Untuk keadaan darurat lainnya, hubungi 112. Sebutkan lokasi tepat dan patokan terdekat.",
    callMedical: "Hubungi 119 · Medis",
    callGeneral: "Hubungi 112 · Umum",
    moreNumbers: "Nomor darurat lainnya",

    mapEyebrow: "PETA",
    mapTitle: "Peta kesehatan & darurat",

    directoryEyebrow: "DIREKTORI",
    directoryTitle: "Direktori layanan kesehatan",
    directoryIntro: "Rumah sakit, puskesmas, klinik, dan apotek di dekat kampung. Jam layanan dapat berubah — hubungi lebih dulu bila memungkinkan.",
    directoryPick: "Tampilkan",
    categories: { puskesmas: "Puskesmas", hospital: "Rumah sakit", clinic: "Klinik", pharmacy: "Apotek" },
    details: "Detail",
    call: "Telepon",
    callEmergency: "Telepon IGD",
    chat: "WhatsApp",
    hoursLabel: "Jam layanan",
    contactLabel: "Kontak",
    addressLabel: "Alamat",
    noteLabel: "Perlu diketahui",
    noContact: "Nomor publik masih dikonfirmasi.",
    confirmTag: "Konfirmasi jam",
    directions: "Petunjuk arah",
    sourceLink: "Sumber",
    contactLabels: {
      emergency: "Gawat darurat (IGD)",
      phone: "Telepon",
      info: "Informasi",
      registration: "Pendaftaran rawat jalan",
      registrationWa: "Pendaftaran (WhatsApp)",
      customerService: "Layanan pelanggan",
      store: "Telepon toko",
      branchWa: "WhatsApp cabang",
      listing: "Telepon (listing bisnis)",
      orderWa: "Pembelian obat (WhatsApp)",
      doctorWa: "Pendaftaran dokter (WhatsApp)",
    },
    facilityText: {
      "puskesmas-gk2": {
        summary: "Sen–Sab pagi",
        area: "Terban",
        desc: "Puskesmas pemerintah untuk Terban dan Kotabaru.",
        hours: ["Pendaftaran: Sen–Kam 07.30–12.00, Jum 07.30–10.00, Sab 07.30–11.00", "Pelayanan: Sen–Kam 07.30–14.30, Jum 07.30–11.30, Sab 07.30–13.00"],
        note: "Gawat darurat hanya selama jam pelayanan — bukan 24 jam.",
      },
      "puskesmas-gk1": {
        summary: "Sen–Sab pagi",
        area: "Baciro",
        desc: "Puskesmas pemerintah untuk Baciro, Klitren, dan Demangan.",
        hours: ["Pendaftaran: Sen–Kam 07.30–12.00, Jum 07.30–10.00, Sab 07.30–11.00", "Pelayanan & farmasi: Sen–Kam 08.00–14.30, Jum 08.00–11.30, Sab 08.00–13.00"],
        note: "Jadwal poli tertentu dapat berbeda.",
      },
      "panti-rapih": {
        summary: "IGD & ambulans 24 jam",
        area: "Terban",
        desc: "Rumah sakit umum.",
        hours: ["IGD dan ambulans: 24 jam setiap hari", "Rawat jalan: sesuai jadwal klinik"],
        note: "Saat darurat, gunakan nomor IGD — nomor pendaftaran berbeda.",
      },
      bethesda: {
        summary: "IGD 24 jam",
        area: "Kotabaru",
        desc: "Rumah sakit umum.",
        hours: ["IGD: 24 jam", "Rawat jalan: sesuai jadwal klinik"],
        note: "Saat darurat, gunakan nomor IGD, bukan nomor informasi.",
      },
      yap: {
        summary: "Darurat mata 24 jam",
        area: "Terban",
        desc: "Rumah sakit khusus mata.",
        hours: ["Gawat darurat: 24 jam setiap hari", "Pendaftaran telepon & WhatsApp: 08.00–15.00"],
        note: "WhatsApp hanya untuk pendaftaran, bukan keadaan darurat.",
      },
      "rumah-sehat-ugm": {
        summary: "Dokter & apotek 24 jam",
        area: "Terban",
        desc: "Klinik pratama dan apotek di bawah Rumah Sakit Akademik UGM.",
        hours: ["Poli umum & apotek: 24 jam setiap hari", "Poli gigi: jadwal tersendiri"],
        note: "Nomor telepon apotek masih dikonfirmasi setelah perubahan pengelolaan.",
      },
      "watsons-galeria": {
        summary: "Apotek 10.00–19.00 setiap hari",
        area: "Galeria Mall",
        desc: "Gerai Watsons dengan layanan apotek di lantai dasar.",
        hours: ["Apotek: 10.00–19.00 setiap hari", "Toko buka lebih lama, apotek tidak"],
        note: "",
      },
      "pharm24-waringin": {
        summary: "Jam belum dikonfirmasi",
        area: "Baciro",
        desc: "Apotek lingkungan.",
        hours: ["Belum dikonfirmasi — listing menyebut 24 jam, hubungi cabang lebih dulu"],
        note: "Ada dua nomor dari sumber berbeda; WhatsApp ditautkan dari halaman resmi PHARM 24.",
      },
      pangastuti: {
        summary: "Sen–Sab 09.00–21.00",
        area: "Kotabaru",
        desc: "Apotek komunitas dengan pembelian obat dan pendaftaran dokter.",
        hours: ["Sen–Sab 09.00–21.00", "Minggu: tutup"],
        note: "Gunakan WhatsApp pembelian obat untuk membeli obat; nomor lain untuk pendaftaran dokter.",
      },
    },

    hotlines: {
      general: { name: "Darurat umum", desc: "Polisi, pemadam, atau medis" },
      medical: { name: "Medis (PSC 119 YES)", desc: "Pingsan, cedera, sesak napas" },
      ambulance: { name: "Ambulans", desc: "Meminta ambulans" },
      police: { name: "Polisi", desc: "Kejahatan atau kecelakaan" },
      fire: { name: "Pemadam kebakaran", desc: "Kebakaran atau orang terjebak" },
      sar: { name: "SAR", desc: "Orang hilang, bencana" },
    },
    localTitle: "Kantor setempat",
    localServices: {
      polresta: "Kepolisian kota",
      damkar: "Markas pemadam kebakaran kota",
      damkarKyaiMojo: "Pos pemadam kebakaran, Tegalrejo",
      sarJogja: "Kantor SAR",
      pmi: "Palang Merah Indonesia",
    },

    mapIntro: "Rumah sakit, puskesmas, apotek, kepolisian, dan pemadam kebakaran dalam satu peta.",
    mapIframeTitle: "Peta kesehatan & keselamatan di sekitar Resonegaran",
    mapOpen: "Buka peta lengkap",

    guidanceEyebrow: "PANDUAN PENGUNJUNG",
    guidanceTitle: "Tetap sehat selama berkunjung",
    tips: [
      { title: "Sebelum berkunjung", text: "Rencanakan rute, bawa air minum dan obat pribadi, periksa cuaca, dan beri tahu pemandu bila ada kebutuhan kesehatan atau mobilitas." },
      { title: "Selama berkunjung", text: "Ikuti rute yang disepakati, perhatikan lalu lintas, jaga kebersihan tangan, minum air yang aman, dan beristirahat di tempat teduh." },
      { title: "Jika merasa tidak sehat", text: "Berhenti, beri tahu pemandu atau tuan rumah, pindah ke tempat sejuk dan aman, lalu cari bantuan medis. Untuk gejala berat, hubungi 119." },
    ],
    heatEyebrow: "TETAP SEJUK",
    heatTitle: "Yogyakarta bisa sangat panas.",
    heatText: "Minum secara teratur, kurangi aktivitas di siang hari, dan beristirahat di tempat teduh.",
    heatSignsLabel: "Berhenti dan dinginkan tubuh jika mengalami",
    heatSigns: ["Pusing", "Lemas", "Sakit kepala", "Mual"],
    heatDanger: "Kebingungan, kolaps, atau pingsan adalah keadaan darurat — hubungi 119 dan mulai dinginkan tubuhnya.",

    instagramEyebrow: "DARI INSTAGRAM KAMI",
    instagramTitle: "Info kesehatan & keselamatan",
    instagramIntro: "Unggahan dari @kastaraya tentang menjaga kesehatan dan keselamatan di Kampung Wisata Terban.",
    instagramOpen: "Ikuti @kastaraya",
    instagramPost: "Unggahan Instagram",

    sourcesTitle: "Sumber & pembaruan",
    sourcesLastReviewed: "Terakhir diperiksa",
    sourcesText: "Diperiksa secara daring dengan situs resmi dan direktori pemerintah. Pemeriksaan lapangan masih berlangsung, sehingga nomor dan jam dapat berubah. Menemukan data yang tidak sesuai? Sampaikan kepada tuan rumah.",
    notice: "Panduan ini hanya untuk informasi pengunjung — bukan saran medis atau pengganti layanan tenaga kesehatan.",
  },
})
