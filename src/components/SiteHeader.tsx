"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Languages } from "lucide-react";
import { useLocale } from "./LocaleProvider";

const links = [
  ["/", "Overview", "نظرة عامة"], ["/timeline", "Timeline", "الخط الزمني"],
  ["/calendar", "Calendar", "التقويم"], ["/models", "Models", "النماذج"],
  ["/evidence", "Evidence", "الأدلة"], ["/sources", "Sources", "المصادر"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const ar = locale === "ar";
  return <header className="topbar global-header">
    <Link className="brand" href="/"><span className="brand-mark"><CalendarDays size={19} /></span><span>{ar ? <>مستكشف <b>التسلسل النبوي</b></> : <>Prophet Chronology <b>Explorer</b></>}</span></Link>
    <nav aria-label={ar ? "التنقل الرئيسي" : "Main navigation"}>{links.map(([href,en,arabic]) => <Link className={pathname === href ? "active" : ""} href={href} key={href}>{ar ? arabic : en}</Link>)}</nav>
    <button className="language" onClick={() => setLocale(ar ? "en" : "ar")}><Languages size={16}/>{ar ? "English" : "العربية"}</button>
  </header>;
}
