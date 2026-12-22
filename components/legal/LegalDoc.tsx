"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Cowork 법적 문서(개인정보처리방침, 이용약관)의 공통 틀. 네 언어를 이 페이지 안에서 고를 수 있다.
// 사이트 전체는 한국어/영어뿐이라, 이 문서들만 일본어·중국어(간체)를 따로 지원한다 (앱이 네 언어를 지원).

export type Section = { title: string; body: string[] };
export type DocLang = "ko" | "en" | "ja" | "zh";
export type DocContent = {
  badge: string;
  title: string;
  effective: string;
  intro: string;
  sections: Section[];
};

const LANGS: { code: DocLang; label: string }[] = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "简体中文" },
];

export default function LegalDoc({
  content,
  related,
}: {
  content: Record<DocLang, DocContent>;
  related?: { href: string; label: Record<DocLang, string> };
}) {
  const { lang: siteLang } = useLanguage();
  const [picked, setPicked] = useState<DocLang | null>(null);

  // ?lang=ja 같은 주소나 브라우저 언어가 일본어·중국어면 그 언어로 연다. 아니면 사이트 언어.
  // 정적 사이트라 주소와 브라우저 언어는 화면이 뜬 뒤에야 읽을 수 있다 (LanguageContext와 같은 방식).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "ko" || q === "en" || q === "ja" || q === "zh") {
      setPicked(q);
      return;
    }
    const nav = navigator.language.toLowerCase();
    if (nav.startsWith("ja")) setPicked("ja");
    else if (nav.startsWith("zh")) setPicked("zh");
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const lang: DocLang = picked ?? siteLang;
  const c = content[lang];

  return (
    <>
      <div className="relative pt-16 overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 py-16">
          <span className="inline-block px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-semibold rounded-full mb-4">
            {c.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">{c.title}</h1>
          <p className="text-blue-200">{c.effective}</p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.code}
                onClick={() => setPicked(l.code)}
                aria-pressed={lang === l.code}
                className={
                  "px-3 py-1 rounded-full text-sm border transition-colors " +
                  (lang === l.code
                    ? "bg-blue-500/30 border-blue-300/60 text-white"
                    : "border-blue-400/30 text-blue-200 hover:bg-blue-500/10")
                }
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <article className="bg-white" lang={lang === "zh" ? "zh-Hans" : lang}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8 py-14 text-slate-700 leading-relaxed">
          <p className="mb-10">{c.intro}</p>
          {c.sections.map((s) => (
            <section key={s.title} className="mb-9">
              <h2 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mb-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
          {related && (
            <p className="mt-12 pt-6 border-t border-slate-200 text-sm">
              {/* 이 사이트는 끝에 /가 붙은 주소를 못 찾으므로 Link(자동으로 / 붙임) 대신 a를 쓴다 */}
              <a href={`${related.href}?lang=${lang}`} className="text-blue-600 hover:underline">
                {related.label[lang]}
              </a>
            </p>
          )}
        </div>
      </article>
    </>
  );
}
