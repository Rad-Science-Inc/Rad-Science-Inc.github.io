"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

// Cowork(직장동료) 앱 개인정보처리방침. 앱 스토어에 등록하는 주소: https://radscience.ai.kr/cowork/privacy/
// 내용을 바꾸면 ko/en 두 블록을 모두 고치고 effective 날짜도 바꿀 것.

type Section = { title: string; body: string[] };

const CONTENT: Record<
  "ko" | "en",
  { badge: string; title: string; effective: string; intro: string; sections: Section[] }
> = {
  ko: {
    badge: "Cowork · 직장동료",
    title: "개인정보처리방침",
    effective: "시행일: 2026년 12월 21일",
    intro:
      "주식회사 래드사이언스(Rad Science Inc., 이하 “회사”)는 Cowork(직장동료) 앱(이하 “앱”)을 만들고 운영합니다. 이 방침은 앱이 어떤 정보를 어디에 저장하는지 설명합니다. 회사는 앱 사용자의 개인정보를 수집하지 않습니다.",
    sections: [
      {
        title: "1. 수집하는 개인정보",
        body: [
          "회사는 앱을 통해 어떠한 개인정보도 수집하지 않습니다.",
          "앱에는 회원가입이나 로그인이 없고, 광고·분석 도구·추적 기능도 없습니다. 앱은 회사의 서버로 어떤 정보도 보내지 않습니다.",
        ],
      },
      {
        title: "2. 기기에 저장되는 정보",
        body: [
          "게임 진행 상황(게임 내 가상 화폐 잔액, 구입한 아이템, 배치, 근무 시간 설정)과 앱 설정(소리, 언어 등)은 사용자의 기기 안에만 저장됩니다.",
          "앱 안에서 “급여”로 표시되는 금액은 게임 진행에만 쓰이는 가상 화폐로, 실제 화폐가 아니며 현금이나 다른 재화로 바꾸거나 돌려받을 수 없습니다.",
          "이 정보는 회사로 전송되지 않으며, 앱을 삭제하면 함께 지워집니다.",
        ],
      },
      {
        title: "3. 기기 간 동기화 (iCloud / Google Play 게임즈)",
        body: [
          "여러 기기에서 진행 상황을 이어 하기 위해, 앱은 기기에 이미 로그인된 사용자 본인의 계정을 사용합니다. iPhone·iPad에서는 Apple iCloud의 키-값 저장소를, Android에서는 Google Play 게임즈의 저장된 게임을 사용합니다.",
          "동기화되는 내용은 게임 내 가상 화폐 잔액, 가상 화폐로 산 아이템, 배치, 무료로 고른 일터뿐입니다. 이 정보는 사용자의 Apple 또는 Google 계정에 저장되며, 회사는 이에 접근할 수 없습니다. 해당 정보의 처리는 Apple과 Google의 개인정보처리방침을 따릅니다.",
        ],
      },
      {
        title: "4. 인앱 결제",
        body: [
          "일터 구매는 Apple App Store 또는 Google Play를 통해 이루어집니다. 결제 수단, 이름, 이메일 등 결제 정보는 Apple과 Google이 처리하며 회사에 전달되지 않습니다.",
          "앱은 구매한 일터를 열어 주기 위해 스토어가 기기로 보내는 구매 확인만 사용합니다.",
        ],
      },
      {
        title: "5. 아동의 개인정보",
        body: [
          "앱은 만 13세 미만 아동을 대상으로 하지 않습니다. 다만 앱은 누구로부터도 개인정보를 수집하지 않습니다.",
        ],
      },
      {
        title: "6. 정보 삭제",
        body: [
          "기기에 저장된 정보는 앱을 삭제하면 지워집니다.",
          "iCloud에 동기화된 정보는 기기의 설정 › [사용자 이름] › iCloud › 계정 저장 공간 관리에서, Google Play 게임즈의 저장된 게임은 Google Play 게임즈 설정에서 삭제할 수 있습니다.",
        ],
      },
      {
        title: "7. 방침의 변경",
        body: [
          "이 방침이 바뀌면 이 페이지에 새 내용과 시행일을 게시합니다.",
        ],
      },
      {
        title: "8. 문의",
        body: [
          "개인정보에 관한 문의는 아래로 연락해 주세요.",
          "주식회사 래드사이언스 (Rad Science Inc.) · contact@radscience.ai.kr",
          "서울특별시 양천구 중앙로32길 55 306호 2A",
        ],
      },
    ],
  },
  en: {
    badge: "Cowork",
    title: "Privacy Policy",
    effective: "Effective: December 21, 2026",
    intro:
      "Rad Science Inc. (“we”) makes and operates the Cowork app (the “app”). This policy explains what information the app handles and where it is stored. We do not collect personal information from app users.",
    sections: [
      {
        title: "1. Information we collect",
        body: [
          "We do not collect any personal information through the app.",
          "The app has no sign-up or login, and no ads, analytics, or tracking. The app does not send any information to our servers.",
        ],
      },
      {
        title: "2. Information stored on your device",
        body: [
          "Your progress (in-game virtual currency balance, items bought, placement, and work-hour settings) and app settings (such as sound and language) are stored only on your device.",
          "The amount shown as “pay” in the app is an in-game virtual currency used only for gameplay. It is not real money, has no monetary value, and cannot be exchanged, cashed out, or refunded for money or anything of value.",
          "This information is never sent to us, and it is removed when you delete the app.",
        ],
      },
      {
        title: "3. Sync across devices (iCloud / Google Play Games)",
        body: [
          "To let you continue on another device, the app uses the account your device is already signed into: Apple iCloud key-value storage on iPhone and iPad, and Google Play Games Saved Games on Android.",
          "Only your in-game virtual currency balance, items bought with it, placement, and your free workplace pick are synced. This information is stored in your own Apple or Google account, and we cannot access it. Apple's and Google's privacy policies apply to it.",
        ],
      },
      {
        title: "4. In-app purchases",
        body: [
          "Workplaces are purchased through the Apple App Store or Google Play. Payment details, your name, and your email are handled by Apple and Google and are not shared with us.",
          "The app only uses the purchase confirmation the store sends to your device, to unlock the workplace you bought.",
        ],
      },
      {
        title: "5. Children",
        body: [
          "The app is not directed at children under 13. In any case, the app does not collect personal information from anyone.",
        ],
      },
      {
        title: "6. Deleting your information",
        body: [
          "Information on your device is removed when you delete the app.",
          "Synced data can be deleted in Settings › [your name] › iCloud › Manage Account Storage on iPhone and iPad, and in your Google Play Games settings on Android.",
        ],
      },
      {
        title: "7. Changes to this policy",
        body: [
          "If this policy changes, we will post the new version and its effective date on this page.",
        ],
      },
      {
        title: "8. Contact",
        body: [
          "For questions about privacy, please contact us:",
          "Rad Science Inc. · contact@radscience.ai.kr",
          "306-2A, 55, Jungang-ro 32-gil, Yangcheon-gu, Seoul, Republic of Korea",
        ],
      },
    ],
  },
};

export default function CoworkPrivacy() {
  const { lang } = useLanguage();
  const c = CONTENT[lang];

  return (
    <>
      <div className="relative pt-16 overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 py-16">
          <span className="inline-block px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-semibold rounded-full mb-4">
            {c.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">{c.title}</h1>
          <p className="text-blue-200">{c.effective}</p>
        </div>
      </div>
      <article className="bg-white">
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
        </div>
      </article>
    </>
  );
}
