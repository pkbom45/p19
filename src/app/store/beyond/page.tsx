import type { Metadata } from "next";
import StoreTemplate from "@/components/StoreTemplate";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

const storeData = {
  logo: "/store-img/logo-tenant-A1-Beyond.jpg",
  title: "Beyond",
  subtitle: "ร้านทำสี ยืด ดัด และตัดผมชาย-หญิง",
  description:
    "ศูนย์ทำสี ยืด ดัด ครบวงจร มีบริการตัดผมชาย-หญิง พร้อมทีมช่างมืออาชีพ ดูแลเส้นผมให้สวยสุขภาพดี",
  time: "09:30 - 19:30 น.",
  hours: "Everyday  09:30 - 19:30",
  phone: "081-8855809",
  email: "beyondsalonbeauty@gmail.com",
  lineId: "@beyondsalon",
  instagram: "beyondsalonbeauty",
  facebookUrl: "https://www.facebook.com/beyondsalonbeauty",
  facebookName: "Beyond Salon Beauty",
  heroImage: "/store-img/beyond/b1.jpg",
  section2: {
    type: "menu" as const,
    items: [
      { name: "📍 สาขา 1", description: "ปากซอยบางบอน 5 ซอย 5", price: "โทร 081-8855809" },
      { name: "📍 สาขา 2", description: "ปากซอยพุทธบูชา 19", price: "โทร 092-4180675" },
      { name: "📍 สาขา 3", description: "The Fourth สาย 4", price: "โทร 065-2252340" },
    ],
    images: [
      "/store-img/beyond/t1.png",
      "/store-img/beyond/t2.png",
    ],
  },
  galleryImages: [
    "/store-img/beyond/b1.jpg",
    "/store-img/beyond/b2.jpg",
    "/store-img/beyond/b3.jpg",
    "/store-img/beyond/b4.jpg",
  ],
};

export const metadata: Metadata = {
  title: "Beyond",
  description: storeData.description,
  alternates: { canonical: "/store/beyond/" },
  openGraph: {
    title: "Beyond | P19 Avenue",
    description: storeData.description,
    url: "/store/beyond/",
    images: [storeData.heroImage],
  },
};

export default function BeyondPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb"
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/" },
          { name: "ร้านค้าทั้งหมด", path: "/store/" },
          { name: storeData.title, path: "/store/beyond/" },
        ])}
      />
      <StoreTemplate store={storeData} />
    </>
  );
}