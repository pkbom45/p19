import type { Metadata } from "next";
import StoreTemplate from "@/components/StoreTemplate";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

const storeData = {
  logo: "/store-img/logo-tenant-A5-Curf%20Studio.jpg",
  title: "Curf Studio",
  subtitle: "Your Beloved Cosy Wellness Studio | Private Pilates",
  description:
    "สตูดิโอพิลาทิสส่วนตัว บรรยากาศอบอุ่น ดูแลทุกการเคลื่อนไหว มีครูพิลาทิสที่ได้รับใบเซอร์และประสบการณ์มากมาย พร้อมอุปกรณ์คุณภาพจากแบรนด์ Elina เปิดให้บริการ 3 สาขา",
  time: "7:00 - 21:00 น.",
  bookingNotice: "Appointment By Booking Only - จองล่วงหน้าเท่านั้น",
  phone: "080-0692799",
  email: "",
  lineId: "@curfstudio",
  instagram: "curfstudio.pilates",
  facebookUrl: "",
  facebookName: "",
  heroImage: "/store-img/curf/c2.jpg",
  section2: {
    type: "service" as const,
    items: [
      { name: "✨ สาขาราชพฤกษ์", description: "Private Class 1,100 บาท, Duo Class 1,900 บาท", price: "" },
      { name: "✨ สาขาบางแค", description: "ทดลอง Private Class 1,100 บาท/ครั้ง", price: "" },
      { name: "✨ สาขาพระราม 2", description: "ทดลอง Private Class 950 บาท/ครั้ง", price: "" },
    ],
    images: [
      "/store-img/curf/c1.jpg",
      "/store-img/curf/c3.jpg",
      "/store-img/curf/c4.jpg",
    ],
  },
  galleryImages: [
    "/store-img/curf/c1.jpg",
    "/store-img/curf/c2.jpg",
    "/store-img/curf/c3.jpg",
    "/store-img/curf/c4.jpg",
  ],
};

export const metadata: Metadata = {
  title: "Curf Studio",
  description: storeData.description,
  alternates: { canonical: "/store/curf-studio/" },
  openGraph: {
    title: "Curf Studio | P19 Avenue",
    description: storeData.description,
    url: "/store/curf-studio/",
    images: [storeData.heroImage],
  },
};

export default function CurfStudioPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb"
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/" },
          { name: "ร้านค้าทั้งหมด", path: "/store/" },
          { name: storeData.title, path: "/store/curf-studio/" },
        ])}
      />
      <StoreTemplate store={storeData} />
    </>
  );
}