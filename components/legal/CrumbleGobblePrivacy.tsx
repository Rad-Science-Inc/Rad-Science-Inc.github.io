"use client";

import LegalDoc, { type ByLang, type DocContent } from "./LegalDoc";

// Crumble Gobble 게임 개인정보처리방침. 앱 스토어와 게임 안에서 여는 주소: https://radscience.ai.kr/crumblegobble/privacy
// 내용을 바꾸면 ko/en 두 블록을 모두 고치고 effective 날짜도 바꿀 것.

const CONTENT: ByLang<DocContent> = {
  ko: {
    badge: "Crumble Gobble",
    title: "개인정보처리방침",
    effective: "시행일: 2026년 12월 25일",
    intro:
      "주식회사 래드사이언스(Rad Science Inc., 이하 “회사”)는 게임 Crumble Gobble을 만들고 운영합니다. 이 방침은 게임이 어떤 정보를 쓰고, 누가 받으며, 이용자가 무엇을 선택할 수 있는지 설명합니다.",
    sections: [
      {
        title: "1. 회사가 직접 수집하는 정보",
        body: [
          "없습니다. 회원가입과 로그인이 없고, 회사 서버로 보내는 정보도 없습니다.",
          "점수, 코인, 꾸미기, 설정은 기기 안에만 저장되며 앱을 삭제하면 함께 지워집니다.",
        ],
      },
      {
        title: "2. 광고 (Google AdMob)",
        body: [
          "게임은 Google AdMob으로 광고를 보여 줍니다. 광고 표시, 노출 횟수 제한, 효과 측정, 부정 사용 방지를 위해 Google과 광고 파트너가 다음 정보를 수집할 수 있습니다.",
          "• 광고 ID 등 기기 식별자",
          "• 인터넷 주소로 추정한 대략적인 위치",
          "• 본 광고, 광고 및 앱과의 상호작용",
          "• 오류, 성능 등 진단 정보",
          "iPhone과 iPad에서는 Apple의 추적 허용 질문에서 “허용”을 누른 경우에만 광고 ID를 사용합니다. 거부해도 광고는 나오지만 관심사와 덜 맞을 수 있습니다.",
          "Google의 정보 이용 방식: policies.google.com/technologies/partner-sites",
          "Google 개인정보처리방침: policies.google.com/privacy",
        ],
      },
      {
        title: "3. 광고에 관한 선택",
        body: [
          "• iPhone, iPad: 설정 › 개인정보 보호 및 보안 › 추적",
          "• Android: 설정 › 개인정보 보호 › 광고에서 광고 ID 삭제",
          "• 유럽경제지역, 영국, 스위스 등 동의가 필요한 지역: 광고를 보여 주기 전에 동의를 묻습니다. 게임의 상점(SHOP) › AD CHOICES에서 언제든 바꿀 수 있습니다.",
          "• No Ads 구매: 라운드 사이 광고와 +30초 광고가 없어집니다. 다른 영상은 직접 선택할 때만 재생됩니다.",
        ],
      },
      {
        title: "4. 인앱 결제",
        body: [
          "결제는 Apple App Store 또는 Google Play가 처리하며, 회사는 결제 정보를 받지 않습니다. 게임은 구매한 상품을 열기 위한 구매 확인만 받습니다.",
        ],
      },
      {
        title: "5. 국외 이전과 보관 기간",
        body: [
          "Google은 광고 정보를 미국 등 다른 나라에서 처리할 수 있으며, 자체 방침에 따라 보관합니다. 회사는 사본을 보관하지 않습니다.",
        ],
      },
      {
        title: "6. 아동의 개인정보",
        body: [
          "게임은 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 정보를 알면서 수집하지 않습니다. 아동이 정보를 제공했다고 생각되면 연락해 주세요.",
        ],
      },
      {
        title: "7. 이용자의 권리",
        body: [
          "이용자는 자신의 정보에 대해 열람, 정정, 삭제, 처리 정지를 요구할 수 있습니다. 회사가 직접 보관하는 정보는 없습니다.",
          "광고 정보는 위 선택 방법이나 Google 문의(support.google.com/policies/troubleshooter/7575787)를 이용해 주세요. 회사로 연락하셔도 도와드립니다.",
        ],
      },
      {
        title: "8. 방침의 변경",
        body: [
          "이 방침이 바뀌면 이 페이지에 새 내용과 시행일을 게시합니다.",
        ],
      },
      {
        title: "9. 문의",
        body: [
          "주식회사 래드사이언스 (Rad Science Inc.) · contact@radscience.ai.kr",
          "서울특별시 양천구 중앙로32길 55 306호 2A",
        ],
      },
    ],
  },
  en: {
    badge: "Crumble Gobble",
    title: "Privacy Policy",
    effective: "Effective: December 25, 2026",
    intro:
      "Rad Science Inc. (“we”) makes and operates the game Crumble Gobble. This policy explains what information the game uses, who gets it, and what you can do about it.",
    sections: [
      {
        title: "1. What we collect ourselves",
        body: [
          "Nothing. The game has no account and no sign-in, and it sends nothing to servers of ours.",
          "Your scores, coins, looks and settings are saved only on your device and are erased when you delete the app.",
        ],
      },
      {
        title: "2. Ads (Google AdMob)",
        body: [
          "The game shows ads through Google AdMob. To show ads, limit how often you see them, measure them and prevent fraud, Google and its advertising partners may collect:",
          "• device identifiers, such as the advertising ID",
          "• your rough location, worked out from your internet address",
          "• which ads you saw, and how you interacted with them and with the app",
          "• crash, performance and other diagnostic data",
          "On iPhone and iPad, the advertising ID is used only if you tap “Allow” when Apple asks about tracking. If you refuse you still get ads, but they may be less relevant.",
          "How Google uses this information: policies.google.com/technologies/partner-sites",
          "Google's privacy policy: policies.google.com/privacy",
        ],
      },
      {
        title: "3. Your choices about ads",
        body: [
          "• iPhone and iPad: Settings › Privacy & Security › Tracking.",
          "• Android: Settings › Privacy › Ads, where you can delete the advertising ID.",
          "• Where the law requires consent, such as the EEA, the UK and Switzerland: the game asks before showing ads. You can change your answer at any time in the game under SHOP › AD CHOICES.",
          "• No Ads purchase: removes the ads between rounds and the ad for +30 seconds. Other videos play only if you choose to watch them.",
        ],
      },
      {
        title: "4. Purchases",
        body: [
          "Purchases go through the Apple App Store or Google Play. They handle your payment details, and we never receive them. The game only gets confirmation of what was bought, so it can unlock it.",
        ],
      },
      {
        title: "5. International transfer and retention",
        body: [
          "Google may process ad data in countries other than yours, including the United States, and keeps it as described in its own policy. We hold no copy of it.",
        ],
      },
      {
        title: "6. Children",
        body: [
          "The game is not directed at children under 13 (or the higher age your country sets), and we do not knowingly collect information from them. If you think a child has given information through the game, write to us.",
        ],
      },
      {
        title: "7. Your rights",
        body: [
          "Depending on where you live, you may have the right to see, correct or delete your information, or to object to its use. We hold no information about you ourselves.",
          "For ad data, use the choices above or contact Google: support.google.com/policies/troubleshooter/7575787. You can also write to us and we will help.",
        ],
      },
      {
        title: "8. Changes",
        body: [
          "If this policy changes, we will post the new version and its date on this page.",
        ],
      },
      {
        title: "9. Contact",
        body: [
          "Rad Science Inc. · contact@radscience.ai.kr",
          "306-2A, 55 Jungang-ro 32-gil, Yangcheon-gu, Seoul, Republic of Korea",
        ],
      },
    ],
  },
};

export default function CrumbleGobblePrivacy() {
  return (
    <LegalDoc
      content={CONTENT}
      links
      related={{ href: "/crumblegobble/contact", label: { ko: "고객지원", en: "Support" } }}
    />
  );
}
