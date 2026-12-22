"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

/** แสดงถึง 2 ม.ค. 2570 23:59:59 (เวลาไทย) — ตั้งแต่ 3 ม.ค. 2570 00:00 เป็นต้นไปไม่แสดง */
const SHOW_UNTIL = new Date("2027-01-03T00:00:00+07:00").getTime();
/** ปิดแล้วไม่โชว์ซ้ำจนกว่าจะปิดเบราว์เซอร์ */
const STORAGE_KEY = "p19-newyear-popup-closed";

export default function NewYearPopup() {
  const [open, setOpen] = useState(false);

  // เช็คฝั่ง client เท่านั้น — หน้านี้เป็น static export จึงตัดสินตอน build ไม่ได้
  useEffect(() => {
    if (Date.now() >= SHOW_UNTIL) return;
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // เบราว์เซอร์ปิด storage — ปิด popup ได้ตามปกติ
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="ประกาศวันหยุดปีใหม่ 2570"
        className="relative w-full max-w-[520px]"
      >
        <div className="max-h-[90vh] overflow-y-auto rounded-2xl bg-[#f2f1ea] shadow-2xl">
          <Image
            src="/img-2/P19-New-Year-2027-LightCream.png"
            alt="ประกาศวันหยุดปีใหม่ของร้านค้าในโครงการ P19 Avenue วันที่ 31 ธันวาคม 2569 ถึง 3 มกราคม 2570"
            width={1200}
            height={1294}
            sizes="(max-width: 640px) 92vw, 520px"
            priority
            className="h-auto w-full"
          />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="ปิดประกาศ"
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-[#1b4f72] shadow-md transition-colors hover:bg-white"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
}
