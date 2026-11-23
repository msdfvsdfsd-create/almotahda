import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function LogoMark({
  className = "h-11 w-11 sm:h-12 sm:w-12",
}: {
  className?: string;
}) {
  return (
    <div className={`relative shrink-0 flex items-center justify-center ${className}`}>
      <Image
        src="/images/almotahda-symbol-clean.png"
        alt="شعار شركة المتحدة للصيانة"
        width={56}
        height={56}
        className="w-full h-full object-contain filter drop-shadow-sm"
        priority
      />
    </div>
  );
}

/** Header / Footer logo lockup with the official brand identity */
export function Logo({
  variant = "light",
  href = "/",
  className = "",
}: {
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#102B40]";
  const subColor = isDark ? "text-[#13B8B0]" : "text-[#087F9B]";
  const tagColor = isDark ? "text-zinc-400" : "text-[#718096]";

  return (
    <Link prefetch={false}
      href={href}
      className={`group inline-flex items-center gap-3 select-none ${className}`}
      aria-label="المتحدة للصيانة - الانتقال إلى الصفحة الرئيسية"
    >
      <LogoMark className="h-11 w-11 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-tight text-right">
        <span className={`text-xl sm:text-[22px] font-black tracking-tight ${titleColor}`}>
          {site.name}
        </span>
        <span className={`text-[11px] sm:text-xs font-bold ${subColor}`}>
          للتبريد والتكييف والأجهزة المنزلية
        </span>
        <span className={`text-[9px] font-semibold tracking-wider uppercase ${tagColor}`}>
          {site.nameEn}
        </span>
      </span>
    </Link>
  );
}
