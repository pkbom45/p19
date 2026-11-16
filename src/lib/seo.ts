/**
 * ค่าคงที่ SEO + JSON-LD ของ P19 Avenue (ใช้ร่วมทุกหน้า)
 * - canonical/OG ต่อหน้า: หน้าแต่ละหน้าตั้ง `alternates.canonical` เอง (ไม่ตั้งที่ layout แล้ว)
 * - breadcrumb: หน้าเพจเป็นคนประกาศเองตามลำดับชั้นจริง
 */

export const SITE_URL = "https://p19avenue.com";
export const SITE_NAME = "P19 Avenue - The Neighborhood Mall";
export const SITE_DESCRIPTION =
  "P19 Avenue — คอมมูนิตี้มอลล์บนถนนพุทธบูชา The Neighborhood Mall ที่รวมร้านค้าและบริการไว้ในที่เดียว";
export const BUSINESS_NAME_TH = "บริษัท เบทเทอร์แลนด์ ดีเวลลอปเมนท์ จำกัด";
export const BUSINESS_NAME_EN = "BETTERLAND DEVELOPMENT CO., LTD.";
export const CONTACT_PHONE = "+66847748475";
export const CONTACT_EMAIL = "info.p19avenue@gmail.com";
export const OG_IMAGE = "/image/og-cover.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "351/1 ถนนพุทธบูชา",
  addressLocality: "แขวงบางมด เขตจอมทอง",
  addressRegion: "กรุงเทพมหานคร",
  postalCode: "10150",
  addressCountry: "TH",
};

const GEO = { "@type": "GeoCoordinates", latitude: 13.6675, longitude: 100.4667 };

const OPENING_HOURS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: day,
  opens: "06:00",
  closes: "22:00",
}));

/** URL เต็มของ path ภายในเว็บ (เติม / ปิดท้ายให้ตรง trailingSlash) */
export function absoluteUrl(path = "/"): string {
  const clean = path.split("#")[0].split("?")[0];
  const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
  return `${SITE_URL}${withSlash === "//" ? "/" : withSlash}`;
}

/** คอมมูนิตี้มอลล์ (ShoppingCenter) — entity หลักของเว็บ */
export function shoppingCenterSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ShoppingCenter",
    "@id": `${SITE_URL}/#shoppingcenter`,
    name: "P19 Avenue",
    alternateName: "P19 Avenue Putthabucha",
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    image: `${SITE_URL}${OG_IMAGE}`,
    logo: `${SITE_URL}/favicon-p19.png`,
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    address: POSTAL_ADDRESS,
    geo: GEO,
    openingHoursSpecification: OPENING_HOURS,
    founder: { "@type": "Organization", name: BUSINESS_NAME_EN, alternateName: BUSINESS_NAME_TH },
    sameAs: ["https://www.facebook.com/p19avenue"],
  };
}

/** บริษัทผู้พัฒนา/เจ้าของโครงการ (Organization) — แยก entity ให้ชัด */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_NAME_EN,
    alternateName: BUSINESS_NAME_TH,
    url: absoluteUrl("/"),
    logo: `${SITE_URL}/favicon-p19.png`,
    address: POSTAL_ADDRESS,
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        areaServed: "TH",
        availableLanguage: ["th", "en"],
      },
    ],
    parentOrganization: { "@id": `${SITE_URL}/#shoppingcenter` },
  };
}

/** เว็บไซต์ (WebSite) — ผูกชื่อเว็บกับ URL + ภาษา */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "P19 Avenue",
    url: absoluteUrl("/"),
    inLanguage: "th-TH",
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** BreadcrumbList — ต้องมี ≥ 2 ระดับ (หน้าแรก → หน้าปัจจุบัน) */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage — ใช้กับคำถามที่แสดงอยู่บนหน้าจริงเท่านั้น (ตามนโยบาย Google) */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** คำถาม-คำตอบที่ใช้ทั้งบนหน้า (มองเห็น) และใน FAQPage schema — ข้อมูลจริงของ P19 Avenue */
export const HOME_FAQ = [
  {
    question: "P19 Avenue เปิดกี่โมง–ปิดกี่โมง?",
    answer: "P19 Avenue เปิดให้บริการทุกวัน เวลา 06:00–22:00 น.",
  },
  {
    question: "P19 Avenue อยู่ที่ไหน?",
    answer: "ตั้งอยู่เลขที่ 351/1 ถนนพุทธบูชา แขวงบางมด เขตจอมทอง กรุงเทพมหานคร 10150",
  },
  {
    question: "P19 Avenue มีร้านค้าอะไรบ้าง?",
    answer:
      "มีร้านค้าและบริการ เช่น Cafe Amazon (กาแฟ), Li Hua (ข้าวหมูแดงฮ่องกง), Beyond (ทำผม), Velaa (อาหารเพื่อสุขภาพและคาเฟ่), Chaanin (นวดเพื่อสุขภาพ) และ Curf Studio (พิลาทิส) — ดูรายละเอียดได้ที่หน้าร้านค้าทั้งหมด",
  },
  {
    question: "สนใจเช่าพื้นที่หรือติดต่อสอบถามได้ช่องทางไหน?",
    answer:
      "ติดต่อได้ที่โทรศัพท์ 084-774-8475 หรืออีเมล info.p19avenue@gmail.com และสามารถติดตามข่าวสารผ่าน Facebook P19 Avenue",
  },
];
