"use client";

import LegalDoc, { type DocContent, type DocLang } from "./LegalDoc";

// Cowork(직장동료) 앱 고객지원. 앱 스토어 '지원 URL'에 등록하는 주소: https://radscience.ai.kr/cowork/contact
// 회사 문의(/contact)와 따로다. 내용을 바꾸면 ko/en/ja/zh 네 블록을 모두 고칠 것.

const EMAIL = "cowork@radscience.ai.kr";

const CONTENT: Record<DocLang, DocContent> = {
  ko: {
    badge: "Cowork · 직장동료",
    title: "고객지원",
    effective: "Cowork 앱에 대한 질문, 오류, 의견을 받는 곳이에요.",
    intro:
      "아래 자주 묻는 질문에서 답을 찾지 못했다면 메일을 보내 주세요. 쓰는 기기 이름과 어떤 일이 있었는지 적어 주시면 더 빨리 도와드릴 수 있어요. 화면 사진도 큰 도움이 돼요.",
    sections: [
      {
        title: "출근 버튼이 눌리지 않아요",
        body: [
          "출근은 설정에서 정한 근무 시간에만 할 수 있어요. 앱을 설치하고 처음 하는 출근만 아무 때나 할 수 있고, 한 시간 동안 이어져요.",
          "지금 출근하고 싶다면 설정에서 출근 시간과 퇴근 시간을 지금 시각이 들어가게 바꿔 주세요.",
        ],
      },
      {
        title: "구매한 일터가 보이지 않아요",
        body: [
          "구매할 때와 같은 스토어 계정으로 로그인했는지 확인한 뒤, 상점 → 일터에서 ‘구매 복원’을 눌러 주세요.",
        ],
      },
      {
        title: "환불받고 싶어요",
        body: [
          "결제와 환불은 앱을 받은 스토어가 처리해요. App Store에서 구매했다면 reportaproblem.apple.com에서, Google Play에서 구매했다면 Google Play의 주문 내역에서 요청해 주세요.",
        ],
      },
      {
        title: "다른 기기에서 월급과 장비가 보이지 않아요",
        body: [
          "iPhone과 iPad는 같은 Apple 계정의 iCloud로, Android 기기는 같은 Google Play 게임즈 계정으로 이어져요. 두 기기가 같은 계정인지 확인해 주세요. 옮겨지는 데 시간이 조금 걸릴 수 있어요.",
          "iPhone·iPad와 Android 사이에는 이어지지 않아요.",
        ],
      },
      {
        title: "소리가 나지 않아요",
        body: [
          "설정에서 음악, 창밖 소리, 효과음의 크기를 확인해 주세요. 음악은 출근해 있는 동안에만 나와요.",
        ],
      },
      {
        title: "만든 곳",
        body: [`주식회사 래드사이언스 (Rad Science Inc.) · ${EMAIL}`],
      },
    ],
  },
  en: {
    badge: "Cowork",
    title: "Support",
    effective: "Questions, problems and ideas about the Cowork app.",
    intro:
      "If the answers below don't help, send us an email. Tell us which device you use and what happened, so we can help faster. A screenshot helps a lot too.",
    sections: [
      {
        title: "The Clock in button doesn't work",
        body: [
          "You can clock in only during the work hours set in Settings. The one exception is your first clock-in after installing the app: it works at any time and lasts one hour.",
          "To clock in now, open Settings and change the start and end times so they include the current time.",
        ],
      },
      {
        title: "A workplace I bought is missing",
        body: [
          "Check that you're signed in to the same store account you bought it with. Then open Shop → Workplace and tap “Restore purchases”.",
        ],
      },
      {
        title: "I'd like a refund",
        body: [
          "Payments and refunds are handled by the store you got the app from. For the App Store, go to reportaproblem.apple.com. For Google Play, request it from your Google Play order history.",
        ],
      },
      {
        title: "My pay and gear aren't on my other device",
        body: [
          "iPhone and iPad sync through iCloud on the same Apple Account. Android devices sync through the same Google Play Games account. Check that both devices use the same account, and allow a little time for the change to arrive.",
          "Progress doesn't sync between iPhone or iPad and Android.",
        ],
      },
      {
        title: "There's no sound",
        body: [
          "Open Settings and check the volume of Music, Weather sounds and Sound effects. Music plays only while you're clocked in.",
        ],
      },
      {
        title: "Made by",
        body: [`Rad Science Inc. · ${EMAIL}`],
      },
    ],
  },
  ja: {
    badge: "Cowork · 同僚",
    title: "サポート",
    effective: "Cowork アプリについてのご質問、不具合、ご意見の窓口です。",
    intro:
      "下のよくある質問で解決しない場合は、メールでお問い合わせください。お使いの端末と、何が起きたかを書いていただくと、より早くご案内できます。スクリーンショットもとても役に立ちます。",
    sections: [
      {
        title: "出勤ボタンが押せません",
        body: [
          "出勤できるのは、設定で決めた勤務時間の間だけです。インストール後の最初の出勤だけは、いつでもでき、1時間続きます。",
          "今すぐ出勤したい場合は、現在の時刻が含まれるように、設定で出勤時間と退勤時間を変更してください。",
        ],
      },
      {
        title: "購入した職場が表示されません",
        body: [
          "購入したときと同じストアアカウントでサインインしているか確認してから、ショップ →「職場」で「購入を復元」を押してください。",
        ],
      },
      {
        title: "返金を希望します",
        body: [
          "お支払いと返金は、アプリを入手したストアが対応します。App Store の場合は reportaproblem.apple.com から、Google Play の場合は Google Play の注文履歴からお申し込みください。",
        ],
      },
      {
        title: "別の端末に給料や道具が表示されません",
        body: [
          "iPhone と iPad は同じ Apple Account の iCloud で、Android 端末は同じ Google Play ゲームのアカウントで同期します。両方の端末が同じアカウントか確認してください。反映まで少し時間がかかることがあります。",
          "iPhone・iPad と Android の間では同期しません。",
        ],
      },
      {
        title: "音が出ません",
        body: [
          "設定で、音楽、天気の音、効果音の音量を確認してください。音楽は出勤している間だけ流れます。",
        ],
      },
      {
        title: "提供元",
        body: [`Rad Science Inc.（주식회사 래드사이언스）· ${EMAIL}`],
      },
    ],
  },
  zh: {
    badge: "Cowork · 同事",
    title: "支持",
    effective: "有关 Cowork 应用的问题、故障和建议，请联系这里。",
    intro:
      "如果下面的常见问题没有解决您的疑问，请给我们发邮件。请写明您使用的设备和遇到的情况，这样我们能更快地帮助您。附上截图也很有帮助。",
    sections: [
      {
        title: "上班按钮点不了",
        body: [
          "只有在设置中设定的工作时间内才能上班。唯一的例外是安装后的第一次上班：任何时间都可以，持续一小时。",
          "如果想现在上班，请在设置中修改上班时间和下班时间，使其包含当前时间。",
        ],
      },
      {
        title: "购买的工作场所不见了",
        body: [
          "请确认您登录的是购买时使用的商店账户，然后打开商店 →“工作地点”，点击“恢复购买”。",
        ],
      },
      {
        title: "我想退款",
        body: [
          "付款和退款由您下载应用的商店处理。通过 App Store 购买的，请前往 reportaproblem.apple.com；通过 Google Play 购买的，请在 Google Play 的订单记录中申请。",
        ],
      },
      {
        title: "另一台设备上看不到工资和装备",
        body: [
          "iPhone 和 iPad 通过同一 Apple 账户的 iCloud 同步，Android 设备通过同一 Google Play 游戏账户同步。请确认两台设备使用的是同一账户。同步可能需要一点时间。",
          "iPhone、iPad 与 Android 之间不能同步。",
        ],
      },
      {
        title: "没有声音",
        body: ["请在设置中检查音乐、天气声音和音效的音量。音乐只在上班期间播放。"],
      },
      {
        title: "开发者",
        body: [`Rad Science Inc.（주식회사 래드사이언스）· ${EMAIL}`],
      },
    ],
  },
};

export default function CoworkContact() {
  return (
    <LegalDoc
      content={CONTENT}
      contact={{
        email: EMAIL,
        subject: "Cowork",
        label: { ko: "메일 보내기", en: "Email us", ja: "メールを送る", zh: "发送邮件" },
      }}
      related={[
        {
          href: "/cowork/privacy",
          label: {
            ko: "개인정보처리방침",
            en: "Privacy Policy",
            ja: "プライバシーポリシー",
            zh: "隐私政策",
          },
        },
        {
          href: "/cowork/terms",
          label: { ko: "이용약관", en: "Terms of Service", ja: "利用規約", zh: "服务条款" },
        },
      ]}
    />
  );
}
