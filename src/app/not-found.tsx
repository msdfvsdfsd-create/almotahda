import Link from "next/link";
import { ArrowLeftIcon, PhoneIcon } from "@/components/icons";
import { site, displayPhone } from "@/content/site";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-zinc-50">
      <div className="max-w-md w-full text-center space-y-6 card p-8 md:p-10 shadow-lg">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-50 text-brand-600 font-extrabold text-3xl">
          404
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-navy-950">
          الصفحة غير موجودة
        </h1>
        <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
          عذراً، الرابط الذي تحاول الوصول إليه غير موجود أو تم نقله. يمكنك العودة
          للصفحة الرئيسية أو التواصل المباشر مع فريق الصيانة.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link prefetch={false} href="/" className="btn btn-primary text-sm font-bold">
            <span>العودة للرئيسية</span>
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${site.phoneHref}`}
            className="btn btn-outline-dark text-sm font-bold"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>اتصل الآن ({displayPhone})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
