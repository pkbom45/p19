import JsonLd from "@/components/JsonLd";
import { HOME_FAQ, faqSchema } from "@/lib/seo";

/**
 * FAQ บนหน้าแรก — เนื้อหาต้องมองเห็นจริงบนหน้า (นโยบาย Google) จึงประกาศ FAQPage จากชุดข้อมูลเดียวกัน
 * ใช้ <details> เพื่อให้ผู้ใช้กดเปิด-ปิดได้ และ crawler อ่านข้อความได้จาก HTML แรก
 */
export default function SectionFaq() {
  return (
    <section id="faq" className="w-full py-16 px-4" style={{ backgroundColor: "#ebeae2" }}>
      <JsonLd id="schema-faq" data={faqSchema(HOME_FAQ)} />
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-black text-center mb-3"
          style={{ fontFamily: "var(--font-sans)", color: "#687369" }}
        >
          คำถามที่พบบ่อย
        </h2>
        <p className="text-center text-gray-500 mb-10">ข้อมูลเบื้องต้นเกี่ยวกับ P19 Avenue</p>
        <div className="space-y-3">
          {HOME_FAQ.map((item) => (
            <details key={item.question} className="group rounded-xl bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between gap-3 font-bold text-gray-800">
                <span>{item.question}</span>
                <span className="text-[#91c73e] transition-transform group-open:rotate-45" aria-hidden="true">＋</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
