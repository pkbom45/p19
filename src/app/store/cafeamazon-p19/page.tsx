import type { Metadata } from "next";
import StoreTemplate from "@/components/StoreTemplate";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

const storeData = {
  logo: "/store-img/logo-tenant-B1-Cafe%20Amazon.jpg",
  title: "Cafe Amazon",
  subtitle: "ร้านกาแฟสัญชาติไทย",
  description:
    "คาเฟ่อเมซอน พร้อมให้บริการเครื่องดื่มคุณภาพจากเมล็ดกาแฟคัดสรร บรรยากาศสบาย ๆ เหมาะสำหรับพักผ่อนหรือทำงาน",
  time: "06:00 - 19:00 น.",
  hours: "Everyday  06:00 - 19:00",
  phone: "063-258-1458",
  email: "",
  lineId: "",
  instagram: "",
  facebookUrl: "https://www.facebook.com/p/Cafe-Amazon-P19-Avenue-61553828324308/",
  facebookName: "Cafe Amazon - P19 Avenue",
  heroImage: "/store-img/amazon/a4.jpg",
  section2: {
    type: "menu" as const,
    items: [
      { name: "อเมริกาโน่", description: "กาแฟดำเข้มข้น สูตรพิเศษ", price: "65 บาท" },
      { name: "ลาเต้", description: "กาแฟนุ่ม ๆ กับนมสด", price: "75 บาท" },
      { name: "มอคค่า", description: "กาแฟผสมช็อคโกแลต", price: "80 บาท" },
    ],
    images: [
      "/store-img/amazon/q2.png",
      "/store-img/amazon/q1.png",
      "/store-img/amazon/q3.png",
    ],
  },
  galleryImages: [
    "/store-img/amazon/a1.jpg",
    "/store-img/amazon/a2.jpg",
    "/store-img/amazon/a3.jpg",
    "/store-img/amazon/a4.jpg",
  ],
};

export const metadata: Metadata = {
  title: "Cafe Amazon",
  description: storeData.description,
  alternates: { canonical: "/store/cafeamazon-p19/" },
  openGraph: {
    title: "Cafe Amazon | P19 Avenue",
    description: storeData.description,
    url: "/store/cafeamazon-p19/",
    images: [storeData.heroImage],
  },
};

export default function CafeAmazonPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb"
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/" },
          { name: "ร้านค้าทั้งหมด", path: "/store/" },
          { name: storeData.title, path: "/store/cafeamazon-p19/" },
        ])}
      />
      <StoreTemplate store={storeData} />
    </>
  );
}