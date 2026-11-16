import type { Metadata } from "next";
import StoreTemplate from "@/components/StoreTemplate";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

const storeData = {
  logo: "/store-img/logo-tenant-A4-Chanin.jpg",
  title: "Chaanin",
  subtitle: "CHAA-NIN Massage | ชนินทร์ มาสสาจ",
  description:
    "ร้านนวดเพื่อสุขภาพ พุทธบูชา-พระราม 2 ให้บริการนวดแผนไทย นวดผ่อนคลาย ด้วยทีมนักนวดมืออาชีพ บรรยากาศเงียบสงบ เพื่อการพักผ่อนอย่างแท้จริง",
  time: "เปิดทุกวัน 10:00 - 20:00 น.",
  hours: "Everyday  10.00 - 20.00",
  phone: "063-6368626",
  email: "chaanin.massage@gmail.com",
  lineId: "@642ckhym",
  instagram: "chaanin.massage",
  facebookUrl: "https://www.facebook.com/p/CHAA-NIN-Massage-l-%E0%B8%8A%E0%B8%99%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C-61585676842179/",
  facebookName: "CHAA-NIN Massage | ชนินทร์",
  heroImage: "/store-img/chaanin/ch2.jpg",
  section2: {
    type: "service" as const,
    items: [
      { name: "📞 โทรศัพท์", description: "063-6368626", price: "" },
      { name: "📧 อีเมล", description: "chaanin.massage@gmail.com", price: "" },
      { name: "Instagram", description: "@chaanin.massage", price: "" },
      { name: "Facebook", description: "CHAA-NIN Massage", price: "" },
      { name: "Line ID", description: "@642ckhym", price: "" },
      { name: "TikTok", description: "@chaanin.massage", price: "" },
    ],
  },
  galleryImages: [
    "/store-img/chaanin/ch1.jpg",
    "/store-img/chaanin/ch2.jpg",
    "/store-img/chaanin/ch3.jpg",
    "/store-img/chaanin/ch4.jpg",
  ],
};

export const metadata: Metadata = {
  title: "Chaanin Massage",
  description: storeData.description,
  alternates: { canonical: "/store/chaanin/" },
  openGraph: {
    title: "Chaanin Massage | P19 Avenue",
    description: storeData.description,
    url: "/store/chaanin/",
    images: [storeData.heroImage],
  },
};

export default function ChaaninPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb"
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/" },
          { name: "ร้านค้าทั้งหมด", path: "/store/" },
          { name: storeData.title, path: "/store/chaanin/" },
        ])}
      />
      <StoreTemplate store={storeData} />
    </>
  );
}