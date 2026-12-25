"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Cowork 문서(개인정보처리방침, 이용약관, 고객지원)의 공통 틀. 네 언어를 이 페이지 안에서 고를 수 있다.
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

// 한국어와 영어는 꼭 있어야 하고, 일본어·중국어는 없으면 고르는 단추도 안 보인다.
export type ByLang<T> = Record<"ko" | "en", T> & Partial<Record<DocLang, T>>;

type Related = { href: string; label: ByLang<string> };

// 글 속의 메일 주소와 아래 주소를 누를 수 있게 한다 (고객지원 페이지, 또는 links를 켠 문서).
const LINKS =
  /((?:cowork|contact)@radscience\.ai\.kr|reportaproblem\.apple\.com|policies\.google\.com\/[a-z/-]+|support\.google\.com\/[a-z/0-9]+)/;
function withLinks(text: string) {
  return text.split(LINKS).map((t, i) =>
    LINKS.test(t) ? (
      <a
        key={i}
        href={t.includes("@") ? `mailto:${t}` : `https://${t}`}
        className="text-blue-600 hover:underline"
      >
        {t}
      </a>
    ) : (
      t
    ),
  );
}

export default function LegalDoc({
  content,
  related,
  contact,
  links = !!contact,
}: {
  content: ByLang<DocContent>;
  related?: Related | Related[];
  /** 있으면 소개 글 아래에 메일 보내기 버튼을 보인다. */
  contact?: { email: string; subject: string; label: ByLang<string> };
  /** 글 속의 주소를 누를 수 있게 한다. */
  links?: boolean;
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

  const wanted: DocLang = picked ?? siteLang;
  const lang: DocLang = content[wanted] ? wanted : "en";
  const c = content[lang] ?? content.en;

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
            {LANGS.filter((l) => content[l.code]).map((l) => (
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
          <p className={contact ? "mb-6" : "mb-10"}>{c.intro}</p>
          {contact && (
            <div className="mb-12">
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`}
                className="inline-block px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
              >
                {contact.label[lang] ?? contact.label.en}
              </a>
              <p className="mt-3 text-sm text-slate-500 select-all">{contact.email}</p>
            </div>
          )}
          {c.sections.map((s) => (
            <section key={s.title} className="mb-9">
              <h2 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mb-2">
                  {links ? withLinks(p) : p}
                </p>
              ))}
            </section>
          ))}
          {related && (
            <p className="mt-12 pt-6 border-t border-slate-200 text-sm">
              {/* 이 사이트는 끝에 /가 붙은 주소를 못 찾으므로 Link(자동으로 / 붙임) 대신 a를 쓴다 */}
              {[related].flat().map((r) => (
                <a
                  key={r.href}
                  href={`${r.href}?lang=${lang}`}
                  className="mr-6 text-blue-600 hover:underline"
                >
                  {r.label[lang] ?? r.label.en}
                </a>
              ))}
            </p>
          )}
        </div>
      </article>
    </>
  );
}
