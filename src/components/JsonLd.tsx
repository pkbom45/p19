/**
 * แทรก JSON-LD (Schema.org) — ต้องเป็น server component (ไม่ต้อง "use client")
 * ใช้ในหน้าเพจที่ต้องการ schema เฉพาะหน้า (breadcrumb, FAQ, ร้านค้า)
 */
export default function JsonLd({ id, data }: { id: string; data: unknown }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // กัน </script> หลุดจากข้อมูล
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
