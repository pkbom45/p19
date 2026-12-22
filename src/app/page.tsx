import type { Metadata } from "next";
import Slide from "@/components/Slide";
import Section1 from "@/components/Section1";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section4 from "@/components/Section4";
import Section5 from "@/components/Section5";
import OurStore from "@/components/OurStore";
import Section6 from "@/components/Section6";
import SectionFaq from "@/components/SectionFaq";
import NewYearPopup from "@/components/NewYearPopup";

/** canonical ของหน้าแรก (เดิมตั้งที่ layout ทำให้ทุกหน้าชี้มาที่นี่) */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <Slide />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <OurStore />
      <SectionFaq />
      <Section6 />
      <NewYearPopup />
    </main>
  );
}
