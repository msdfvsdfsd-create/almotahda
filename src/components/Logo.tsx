import Link from "next/link";

/** Flat brand mark: navy house + crossed tools + orange orbit swoosh. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="شعار المتحدة للصيانة"
    >
      {/* orange orbit swoosh */}
      <path
        d="M6.5 26.5C6.5 13.9 17.2 5.2 29.8 5.8"
        fill="none"
        stroke="#F97316"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M41.6 20.8c1.7 10.7-7.4 20.6-18.9 21.5"
        fill="none"
        stroke="#F97316"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {/* house */}
      <path
        d="M24 9.6 41 23.2h-6.1v14.2H13.1V23.2H7L24 9.6z"
        fill="#0E2A5C"
      />
      {/* window */}
      <rect x="21.5" y="15.4" width="5" height="5" rx="1.1" fill="#F97316" />
      {/* crossed tools */}
      <path
        d="M17.6 33.6 30.2 21"
        stroke="#FFFFFF"
        strokeWidth="2.9"
        strokeLinecap="round"
      />
      <path
        d="M30.4 33.6 17.8 21"
        stroke="#FFFFFF"
        strokeWidth="2.9"
        strokeLinecap="round"
      />
      <circle cx="17.6" cy="33.6" r="1.7" fill="#FFFFFF" />
      <circle cx="30.4" cy="33.6" r="1.7" fill="#FFFFFF" />
    </svg>
  );
}

/** Header/footer lockup: mark + Arabic wordmark + descriptor. */
export function Logo({
  variant = "light",
  href = "/",
  className = "",
}: {
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}) {
  const titleColor = variant === "light" ? "text-navy-800" : "text-white";
  const subColor = variant === "light" ? "text-brand-600" : "text-brand-400";

  return (
    <Link
      href={href}
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="الانتقال إلى الصفحة الرئيسية"
    >
      <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex flex-col leading-tight">
        <span className={`text-xl font-extrabold tracking-tight ${titleColor}`}>
          المتحدة
        </span>
        <span className={`text-[11px] font-bold ${subColor}`}>
          للصيانة والخدمات الفنية
        </span>
      </span>
    </Link>
  );
}
