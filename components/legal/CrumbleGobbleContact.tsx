"use client";

import LegalDoc, { type ByLang, type DocContent } from "./LegalDoc";

// Crumble Gobble 게임 고객지원. 앱 스토어 '지원 URL' 주소: https://radscience.ai.kr/crumblegobble/contact
// 내용을 바꾸면 ko/en 두 블록을 모두 고칠 것.

const CONTENT: ByLang<DocContent> = {
  ko: {
    badge: "Crumble Gobble",
    title: "고객지원",
    effective: "Crumble Gobble에 대한 질문, 오류, 의견을 받는 곳이에요.",
    intro:
      "아래에서 답을 찾지 못했다면 메일을 보내 주세요. 쓰는 기기 이름과 어떤 일이 있었는지 적어 주시면 더 빨리 도와드릴 수 있어요.",
    sections: [
      {
        title: "구매한 상품이 보이지 않아요",
        body: [
          "구매할 때와 같은 스토어 계정으로 로그인했는지 확인한 뒤, SHOP을 열고 아래로 내려 RESTORE PURCHASES를 눌러 주세요.",
        ],
      },
      {
        title: "No Ads를 샀는데 영상이 나와요",
        body: [
          "No Ads는 라운드 사이 광고와 +30초 광고를 없애요. 코인 두 배 같은 다른 영상은 직접 눌렀을 때만 나와요.",
        ],
      },
      {
        title: "환불받고 싶어요",
        body: [
          "결제와 환불은 앱을 받은 스토어가 처리해요. App Store는 reportaproblem.apple.com에서, Google Play는 주문 내역에서 요청해 주세요.",
        ],
      },
      {
        title: "만든 곳",
        body: [
          "주식회사 래드사이언스 (Rad Science Inc.) · contact@radscience.ai.kr",
        ],
      },
    ],
  },
  en: {
    badge: "Crumble Gobble",
    title: "Support",
    effective: "Questions, problems and ideas about Crumble Gobble.",
    intro:
      "If the answers below don't help, send us an email. Tell us which device you use and what happened, so we can help faster.",
    sections: [
      {
        title: "My purchase is missing",
        body: [
          "Check that you're signed in to the same store account you bought it with. Then open SHOP, scroll down and tap RESTORE PURCHASES.",
        ],
      },
      {
        title: "I bought No Ads. Why do I still see videos?",
        body: [
          "No Ads removes the ads between rounds and the ad for +30 seconds. The other videos, such as double coins, are extras that play only when you tap them.",
        ],
      },
      {
        title: "I'd like a refund",
        body: [
          "Payments and refunds are handled by the store you got the game from. For the App Store, go to reportaproblem.apple.com. For Google Play, request it from your order history.",
        ],
      },
      {
        title: "Made by",
        body: [
          "Rad Science Inc. · contact@radscience.ai.kr",
        ],
      },
    ],
  },
};

export default function CrumbleGobbleContact() {
  return (
    <LegalDoc
      content={CONTENT}
      contact={{
        email: "contact@radscience.ai.kr",
        subject: "Crumble Gobble",
        label: { ko: "메일 보내기", en: "Email us" },
      }}
      related={{
        href: "/crumblegobble/privacy",
        label: { ko: "개인정보처리방침", en: "Privacy Policy" },
      }}
    />
  );
}
