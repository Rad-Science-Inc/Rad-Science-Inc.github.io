"use client";

import LegalDoc, { type DocContent, type DocLang } from "./LegalDoc";

// Cowork(직장동료) 앱 이용약관. 스토어에 등록하는 주소: https://radscience.ai.kr/cowork/terms
// 내용을 바꾸면 ko/en/ja/zh 네 블록을 모두 고치고 effective 날짜도 바꿀 것.

const CONTENT: Record<DocLang, DocContent> = {
  ko: {
    badge: "Cowork · 직장동료",
    title: "이용약관",
    effective: "시행일: 2026년 12월 22일",
    intro:
      "이 약관은 주식회사 래드사이언스(Rad Science Inc., 이하 “회사”)가 제공하는 Cowork(직장동료) 앱(이하 “앱”)의 이용 조건을 정합니다. 앱을 내려받거나 사용하면 이 약관에 동의한 것으로 봅니다.",
    sections: [
      {
        title: "1. 앱 사용",
        body: [
          "회사는 사용자에게 앱을 개인적·비상업적 목적으로 사용할 수 있는 양도 불가능한 비독점적 권리를 부여합니다.",
          "앱과 그 안의 그림, 소리, 글, 캐릭터 등 모든 콘텐츠의 권리는 회사 또는 정당한 권리자에게 있습니다.",
        ],
      },
      {
        title: "2. 게임 내 가상 화폐",
        body: [
          "앱 안에서 “급여”, “월급”, “잔액” 등으로 표시되는 금액은 게임 진행에만 쓰이는 가상 화폐입니다. 실제 화폐가 아니며, 금전적 가치가 없고, 현금이나 다른 재화로 바꾸거나 환불받거나 다른 사람에게 넘길 수 없습니다.",
          "가상 화폐는 실제 돈으로 살 수 없으며, 앱 안에서 근무 시간에 따라 쌓이고 게임 속 물건을 사는 데만 쓰입니다.",
          "오류로 잘못 쌓이거나 쓰인 가상 화폐는 회사가 바로잡을 수 있습니다.",
        ],
      },
      {
        title: "3. 유료 구매",
        body: [
          "일부 일터는 Apple App Store 또는 Google Play의 인앱 결제로 구매합니다. 결제, 청구, 환불은 해당 스토어의 약관과 환불 정책을 따릅니다.",
          "구매한 일터는 같은 스토어 계정으로 앱의 ‘구매 복원’을 통해 다시 받을 수 있습니다.",
        ],
      },
      {
        title: "4. 진행 상황과 데이터",
        body: [
          "진행 상황은 사용자의 기기와, 사용하는 경우 사용자 본인의 iCloud 또는 Google Play 게임즈 계정에만 저장됩니다. 회사는 이 데이터를 보관하지 않으므로, 기기 분실·앱 삭제·계정 변경 등으로 사라진 진행 상황을 복구해 드릴 수 없습니다. 유료로 구매한 일터는 3항에 따라 복원할 수 있습니다.",
          "개인정보의 처리는 개인정보처리방침을 따릅니다.",
        ],
      },
      {
        title: "5. 금지 행위",
        body: [
          "앱을 변조·해킹하거나, 리버스 엔지니어링하거나, 오류나 기기 설정을 악용해 비정상적으로 가상 화폐나 물건을 얻는 행위, 그리고 앱을 법에 어긋나는 목적으로 쓰는 행위를 금지합니다.",
        ],
      },
      {
        title: "6. 앱의 변경과 중단",
        body: [
          "회사는 앱을 개선하기 위해 기능, 콘텐츠, 가상 화폐로 살 수 있는 물건과 가격을 바꿀 수 있습니다.",
          "회사는 앱의 제공을 중단할 수 있으며, 이 경우 가능한 한 미리 알립니다. 유료 구매에 관한 사용자의 권리는 관련 법령과 스토어 정책에 따라 보호됩니다.",
        ],
      },
      {
        title: "7. 책임의 제한",
        body: [
          "앱은 “있는 그대로” 제공됩니다. 회사는 법령이 허용하는 범위에서, 앱이 중단 없이 또는 오류 없이 작동한다고 보증하지 않으며 앱 사용으로 생긴 간접적인 손해에 책임지지 않습니다.",
          "다만 회사의 고의 또는 중대한 과실로 인한 손해, 그리고 관련 법령상 배제할 수 없는 소비자의 권리에는 이 조항이 적용되지 않습니다.",
        ],
      },
      {
        title: "8. 약관의 변경",
        body: [
          "약관을 바꾸면 이 페이지에 새 내용과 시행일을 게시합니다. 바뀐 약관이 시행된 뒤에도 앱을 계속 사용하면 바뀐 약관에 동의한 것으로 봅니다.",
        ],
      },
      {
        title: "9. 준거법과 분쟁 해결",
        body: [
          "이 약관은 대한민국 법률을 따릅니다. 앱과 관련된 분쟁은 민사소송법에 따른 관할 법원에서 해결합니다.",
          "사용자가 거주하는 나라의 법령이 보장하는 소비자 권리는 이 약관으로 제한되지 않습니다.",
        ],
      },
      {
        title: "10. 문의",
        body: [
          "주식회사 래드사이언스 (Rad Science Inc.) · cowork@radscience.ai.kr",
          "서울특별시 양천구 중앙로32길 55 306호 2A",
        ],
      },
    ],
  },
  en: {
    badge: "Cowork",
    title: "Terms of Service",
    effective: "Effective: December 22, 2026",
    intro:
      "These terms govern your use of the Cowork app (the “app”) provided by Rad Science Inc. (“we”). By downloading or using the app, you agree to these terms.",
    sections: [
      {
        title: "1. Using the app",
        body: [
          "We grant you a personal, non-commercial, non-transferable, non-exclusive right to use the app.",
          "The app and all of its content, including art, sounds, text and characters, belong to us or their rightful owners.",
        ],
      },
      {
        title: "2. In-game virtual currency",
        body: [
          "Amounts shown in the app as “pay”, “earnings” or “balance” are an in-game virtual currency used only for gameplay. It is not real money, has no monetary value, and cannot be exchanged, cashed out, refunded or transferred to anyone.",
          "The virtual currency cannot be bought with real money. It is earned in the app during your work hours and can only be spent on in-game items.",
          "We may correct virtual currency that was earned or spent in error.",
        ],
      },
      {
        title: "3. Purchases",
        body: [
          "Some workplaces are sold as in-app purchases through the Apple App Store or Google Play. Payment, billing and refunds are governed by that store's terms and refund policy.",
          "You can get a purchased workplace back with the app's “Restore purchases” option using the same store account.",
        ],
      },
      {
        title: "4. Your progress and data",
        body: [
          "Your progress is stored only on your device and, if you use it, in your own iCloud or Google Play Games account. We do not keep a copy, so we cannot recover progress lost when a device is lost, the app is deleted or an account is changed. Purchased workplaces can be restored as described in section 3.",
          "Our Privacy Policy explains how information is handled.",
        ],
      },
      {
        title: "5. Prohibited conduct",
        body: [
          "You may not modify, hack or reverse-engineer the app, exploit bugs or device settings to obtain virtual currency or items abnormally, or use the app for any unlawful purpose.",
        ],
      },
      {
        title: "6. Changes to the app",
        body: [
          "We may change the app's features, content, and the items and prices available for virtual currency to improve it.",
          "We may stop offering the app, and will give advance notice where possible. Your rights regarding paid purchases remain protected under applicable law and store policies.",
        ],
      },
      {
        title: "7. Limitation of liability",
        body: [
          "The app is provided “as is”. To the extent permitted by law, we do not guarantee that the app will run without interruption or errors, and we are not liable for indirect damages arising from its use.",
          "This does not apply to damage caused by our intent or gross negligence, or to consumer rights that cannot be excluded by law.",
        ],
      },
      {
        title: "8. Changes to these terms",
        body: [
          "If these terms change, we will post the new version and its effective date on this page. Continuing to use the app after the new terms take effect means you accept them.",
        ],
      },
      {
        title: "9. Governing law and disputes",
        body: [
          "These terms are governed by the laws of the Republic of Korea. Disputes relating to the app will be resolved by the court with jurisdiction under the Korean Civil Procedure Act.",
          "Nothing in these terms limits the consumer rights you have under the laws of the country where you live.",
        ],
      },
      {
        title: "10. Contact",
        body: [
          "Rad Science Inc. · cowork@radscience.ai.kr",
          "306-2A, 55, Jungang-ro 32-gil, Yangcheon-gu, Seoul, Republic of Korea",
        ],
      },
    ],
  },
  ja: {
    badge: "Cowork · 同僚",
    title: "利用規約",
    effective: "施行日：2026年12月22日",
    intro:
      "本規約は、Rad Science Inc.（주식회사 래드사이언스、以下「当社」）が提供する Cowork（同僚）アプリ（以下「本アプリ」）の利用条件を定めるものです。本アプリをダウンロードまたは使用した時点で、本規約に同意したものとみなします。",
    sections: [
      {
        title: "1. 本アプリの使用",
        body: [
          "当社は利用者に対し、本アプリを個人的・非商業的な目的で使用する、譲渡不能かつ非独占的な権利を付与します。",
          "本アプリおよびその中のイラスト、サウンド、テキスト、キャラクターなどすべてのコンテンツの権利は、当社または正当な権利者に帰属します。",
        ],
      },
      {
        title: "2. ゲーム内仮想通貨",
        body: [
          "本アプリ内で「給料」「残高」などと表示される金額は、ゲームの進行にのみ使われる仮想通貨です。実際の通貨ではなく、金銭的価値はなく、現金その他の価値あるものとの交換、換金、払い戻し、他人への譲渡はできません。",
          "仮想通貨は実際のお金で購入することはできず、本アプリ内で勤務時間に応じて貯まり、ゲーム内のアイテムの購入にのみ使えます。",
          "誤って付与または使用された仮想通貨は、当社が訂正することがあります。",
        ],
      },
      {
        title: "3. 有料購入",
        body: [
          "一部の職場は、Apple App Store または Google Play のアプリ内課金で購入できます。支払い、請求、返金は各ストアの規約および返金ポリシーに従います。",
          "購入した職場は、同じストアアカウントで本アプリの「購入を復元」から再取得できます。",
        ],
      },
      {
        title: "4. 進行状況とデータ",
        body: [
          "進行状況は、利用者の端末と、利用している場合は利用者本人の iCloud または Google Play ゲームのアカウントにのみ保存されます。当社はこのデータを保管しないため、端末の紛失、アプリの削除、アカウントの変更などで失われた進行状況を復元することはできません。有料で購入した職場は第3条のとおり復元できます。",
          "個人情報の取り扱いはプライバシーポリシーに従います。",
        ],
      },
      {
        title: "5. 禁止事項",
        body: [
          "本アプリの改ざん、ハッキング、リバースエンジニアリング、不具合や端末設定を悪用して仮想通貨やアイテムを不正に得る行為、および法令に反する目的での使用を禁止します。",
        ],
      },
      {
        title: "6. 本アプリの変更と提供終了",
        body: [
          "当社は本アプリを改善するため、機能、コンテンツ、仮想通貨で購入できるアイテムおよびその価格を変更することがあります。",
          "当社は本アプリの提供を終了することがあり、その場合は可能な限り事前にお知らせします。有料購入に関する利用者の権利は、関連法令およびストアのポリシーに従って保護されます。",
        ],
      },
      {
        title: "7. 責任の制限",
        body: [
          "本アプリは「現状有姿」で提供されます。当社は法令で認められる範囲において、本アプリが中断なくまたはエラーなく動作することを保証せず、本アプリの使用により生じた間接的な損害について責任を負いません。",
          "ただし、当社の故意または重大な過失による損害、および法令上排除できない消費者の権利には、本条は適用されません。",
        ],
      },
      {
        title: "8. 本規約の変更",
        body: [
          "本規約を変更した場合は、新しい内容と施行日を本ページに掲載します。変更後の規約の施行後も本アプリを使い続けた場合、変更後の規約に同意したものとみなします。",
        ],
      },
      {
        title: "9. 準拠法と紛争解決",
        body: [
          "本規約は大韓民国の法律に準拠します。本アプリに関する紛争は、大韓民国民事訴訟法に基づく管轄裁判所で解決します。",
          "利用者が居住する国の法令で保障される消費者の権利は、本規約によって制限されません。",
        ],
      },
      {
        title: "10. お問い合わせ",
        body: [
          "Rad Science Inc.（주식회사 래드사이언스）· cowork@radscience.ai.kr",
          "大韓民国 ソウル特別市 陽川区 中央路32ギル 55 306号 2A",
        ],
      },
    ],
  },
  zh: {
    badge: "Cowork · 同事",
    title: "服务条款",
    effective: "生效日期：2026年12月22日",
    intro:
      "本条款规定了 Rad Science Inc.（주식회사 래드사이언스，以下简称“我们”）提供的 Cowork（同事）应用（以下简称“本应用”）的使用条件。下载或使用本应用即表示您同意本条款。",
    sections: [
      {
        title: "1. 使用本应用",
        body: [
          "我们授予您以个人、非商业目的使用本应用的不可转让、非独占的权利。",
          "本应用及其中的图画、声音、文字、角色等所有内容的权利归我们或合法权利人所有。",
        ],
      },
      {
        title: "2. 游戏内虚拟货币",
        body: [
          "本应用中显示为“工资”“余额”等的金额是仅用于游戏进程的游戏内虚拟货币。它不是真实货币，不具有任何货币价值，不能兑换、提现、退款或转让给他人。",
          "虚拟货币不能用真实货币购买，只能在本应用中随工作时间累积，并仅可用于购买游戏内物品。",
          "对于因错误而获得或花费的虚拟货币，我们可以予以更正。",
        ],
      },
      {
        title: "3. 付费购买",
        body: [
          "部分工作场所可通过 Apple App Store 或 Google Play 的应用内购买获得。付款、计费和退款适用相应商店的条款和退款政策。",
          "已购买的工作场所可使用同一商店账户，通过本应用的“恢复购买”重新获得。",
        ],
      },
      {
        title: "4. 游戏进度与数据",
        body: [
          "游戏进度仅存储在您的设备上，以及（如您使用）您本人的 iCloud 或 Google Play 游戏账户中。我们不保存这些数据，因此无法恢复因设备丢失、删除应用或更换账户等原因丢失的进度。付费购买的工作场所可按第3条恢复。",
          "个人信息的处理适用我们的隐私政策。",
        ],
      },
      {
        title: "5. 禁止行为",
        body: [
          "禁止篡改、破解或反向工程本应用，禁止利用漏洞或设备设置以不正当方式获取虚拟货币或物品，禁止将本应用用于任何违法目的。",
        ],
      },
      {
        title: "6. 本应用的变更与终止",
        body: [
          "为改进本应用，我们可能会更改其功能、内容以及可用虚拟货币购买的物品和价格。",
          "我们可能会停止提供本应用，届时将尽可能提前通知。您关于付费购买的权利将依照相关法律和商店政策受到保护。",
        ],
      },
      {
        title: "7. 责任限制",
        body: [
          "本应用按“现状”提供。在法律允许的范围内，我们不保证本应用不间断或无错误地运行，也不对因使用本应用而产生的间接损失承担责任。",
          "但因我们的故意或重大过失造成的损失，以及法律上不能排除的消费者权利，不适用本条。",
        ],
      },
      {
        title: "8. 条款变更",
        body: [
          "如本条款发生变更，我们将在本页面发布新内容及生效日期。变更后的条款生效后继续使用本应用，即视为您同意变更后的条款。",
        ],
      },
      {
        title: "9. 适用法律与争议解决",
        body: [
          "本条款受大韩民国法律管辖。与本应用相关的争议由依据大韩民国《民事诉讼法》具有管辖权的法院解决。",
          "您所在国家法律所保障的消费者权利不受本条款限制。",
        ],
      },
      {
        title: "10. 联系我们",
        body: [
          "Rad Science Inc.（주식회사 래드사이언스）· cowork@radscience.ai.kr",
          "大韩民国首尔特别市阳川区中央路32街55号 306室 2A",
        ],
      },
    ],
  },
};

export default function CoworkTerms() {
  return (
    <LegalDoc
      content={CONTENT}
      related={{
        href: "/cowork/privacy",
        label: {
          ko: "개인정보처리방침",
          en: "Privacy Policy",
          ja: "プライバシーポリシー",
          zh: "隐私政策",
        },
      }}
    />
  );
}
