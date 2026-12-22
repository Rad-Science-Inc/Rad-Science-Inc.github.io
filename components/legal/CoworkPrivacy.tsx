"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Cowork(직장동료) 앱 개인정보처리방침. 앱 스토어에 등록하는 주소: https://radscience.ai.kr/cowork/privacy/
// 내용을 바꾸면 ko/en/ja/zh 네 블록을 모두 고치고 effective 날짜도 바꿀 것.
// 사이트 전체는 한국어/영어뿐이라, 이 페이지만 일본어·중국어(간체)를 따로 고를 수 있다 (앱이 네 언어를 지원).

type Section = { title: string; body: string[] };
type PolicyLang = "ko" | "en" | "ja" | "zh";

const LANGS: { code: PolicyLang; label: string }[] = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "简体中文" },
];

const CONTENT: Record<
  PolicyLang,
  { badge: string; title: string; effective: string; intro: string; sections: Section[] }
> = {
  ko: {
    badge: "Cowork · 직장동료",
    title: "개인정보처리방침",
    effective: "시행일: 2026년 12월 22일",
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
    effective: "Effective: December 22, 2026",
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
  ja: {
    badge: "Cowork · 同僚",
    title: "プライバシーポリシー",
    effective: "施行日：2026年12月22日",
    intro:
      "Rad Science Inc.（주식회사 래드사이언스、以下「当社」）は、Cowork（同僚）アプリ（以下「本アプリ」）を開発・運営しています。本ポリシーは、本アプリがどのような情報をどこに保存するかを説明するものです。当社は本アプリの利用者から個人情報を収集しません。",
    sections: [
      {
        title: "1. 収集する個人情報",
        body: [
          "当社は、本アプリを通じていかなる個人情報も収集しません。",
          "本アプリには会員登録やログインはなく、広告、分析ツール、トラッキング機能もありません。本アプリは当社のサーバーにいかなる情報も送信しません。",
        ],
      },
      {
        title: "2. 端末に保存される情報",
        body: [
          "ゲームの進行状況（ゲーム内仮想通貨の残高、購入したアイテム、配置、勤務時間の設定）とアプリの設定（音量、言語など）は、利用者の端末内にのみ保存されます。",
          "本アプリ内で「給料」として表示される金額は、ゲームの進行にのみ使われる仮想通貨です。実際の通貨ではなく、金銭的価値はなく、現金その他の価値あるものと交換、換金、払い戻しすることはできません。",
          "これらの情報が当社に送信されることはなく、本アプリを削除すると一緒に消去されます。",
        ],
      },
      {
        title: "3. 端末間の同期（iCloud / Google Play ゲーム）",
        body: [
          "別の端末でも続きを遊べるように、本アプリは端末にすでにサインインしている利用者本人のアカウントを使用します。iPhone・iPadでは Apple iCloud のキー値ストレージを、Androidでは Google Play ゲームの保存済みゲームを使用します。",
          "同期されるのは、ゲーム内仮想通貨の残高、仮想通貨で購入したアイテム、配置、無料で選んだ職場のみです。これらの情報は利用者の Apple または Google アカウントに保存され、当社はアクセスできません。これらの情報の取り扱いには、Apple および Google のプライバシーポリシーが適用されます。",
        ],
      },
      {
        title: "4. アプリ内課金",
        body: [
          "職場の購入は Apple App Store または Google Play を通じて行われます。支払い方法、氏名、メールアドレスなどの決済情報は Apple と Google が取り扱い、当社には提供されません。",
          "本アプリは、購入した職場を開放するために、ストアが端末に送る購入確認のみを使用します。",
        ],
      },
      {
        title: "5. 子どもの個人情報",
        body: [
          "本アプリは13歳未満の子どもを対象としていません。なお、本アプリは誰からも個人情報を収集しません。",
        ],
      },
      {
        title: "6. 情報の削除",
        body: [
          "端末に保存された情報は、本アプリを削除すると消去されます。",
          "iCloud に同期された情報は、iPhone・iPad の 設定 › [ユーザ名] › iCloud › アカウントのストレージを管理 から、Google Play ゲームの保存済みゲームは Google Play ゲームの設定から削除できます。",
        ],
      },
      {
        title: "7. 本ポリシーの変更",
        body: [
          "本ポリシーを変更した場合は、新しい内容と施行日を本ページに掲載します。",
        ],
      },
      {
        title: "8. お問い合わせ",
        body: [
          "個人情報に関するお問い合わせは、以下までご連絡ください。",
          "Rad Science Inc.（주식회사 래드사이언스）· contact@radscience.ai.kr",
          "大韓民国 ソウル特別市 陽川区 中央路32ギル 55 306号 2A",
        ],
      },
    ],
  },
  zh: {
    badge: "Cowork · 同事",
    title: "隐私政策",
    effective: "生效日期：2026年12月22日",
    intro:
      "Rad Science Inc.（주식회사 래드사이언스，以下简称“我们”）开发并运营 Cowork（同事）应用（以下简称“本应用”）。本政策说明本应用处理哪些信息以及这些信息存储在哪里。我们不收集本应用用户的个人信息。",
    sections: [
      {
        title: "1. 我们收集的个人信息",
        body: [
          "我们不会通过本应用收集任何个人信息。",
          "本应用没有注册或登录，也没有广告、分析工具或追踪功能。本应用不会向我们的服务器发送任何信息。",
        ],
      },
      {
        title: "2. 存储在设备上的信息",
        body: [
          "游戏进度（游戏内虚拟货币余额、已购买的物品、摆放位置及工作时间设置）和应用设置（如音量、语言）仅存储在您的设备上。",
          "本应用中显示为“工资”的金额是仅用于游戏进程的游戏内虚拟货币。它不是真实货币，不具有任何货币价值，不能兑换、提现或退款为金钱或任何有价物品。",
          "这些信息不会发送给我们，删除本应用时会一并删除。",
        ],
      },
      {
        title: "3. 跨设备同步（iCloud / Google Play 游戏）",
        body: [
          "为了让您在其他设备上继续游戏，本应用会使用您设备上已登录的本人账户：在 iPhone 和 iPad 上使用 Apple iCloud 键值存储，在 Android 上使用 Google Play 游戏的已保存游戏。",
          "同步的内容仅限游戏内虚拟货币余额、用虚拟货币购买的物品、摆放位置以及您免费选择的工作场所。这些信息存储在您自己的 Apple 或 Google 账户中，我们无法访问。这些信息的处理适用 Apple 和 Google 的隐私政策。",
        ],
      },
      {
        title: "4. 应用内购买",
        body: [
          "工作场所通过 Apple App Store 或 Google Play 购买。付款方式、姓名、电子邮件等支付信息由 Apple 和 Google 处理，不会提供给我们。",
          "本应用仅使用商店发送到您设备的购买确认来解锁您购买的工作场所。",
        ],
      },
      {
        title: "5. 儿童隐私",
        body: [
          "本应用并非面向13岁以下儿童。无论如何，本应用不会向任何人收集个人信息。",
        ],
      },
      {
        title: "6. 删除信息",
        body: [
          "删除本应用时，存储在设备上的信息将被删除。",
          "同步到 iCloud 的数据可在 iPhone 和 iPad 的 设置 › [您的姓名] › iCloud › 管理账户储存空间 中删除；Google Play 游戏的已保存游戏可在 Google Play 游戏设置中删除。",
        ],
      },
      {
        title: "7. 政策变更",
        body: [
          "如本政策发生变更，我们将在本页面发布新内容及生效日期。",
        ],
      },
      {
        title: "8. 联系我们",
        body: [
          "如对隐私有任何疑问，请通过以下方式联系我们：",
          "Rad Science Inc.（주식회사 래드사이언스）· contact@radscience.ai.kr",
          "大韩民国首尔特别市阳川区中央路32街55号 306室 2A",
        ],
      },
    ],
  },
};

export default function CoworkPrivacy() {
  const { lang: siteLang } = useLanguage();
  const [picked, setPicked] = useState<PolicyLang | null>(null);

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

  const lang: PolicyLang = picked ?? siteLang;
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
        </div>
      </article>
    </>
  );
}
