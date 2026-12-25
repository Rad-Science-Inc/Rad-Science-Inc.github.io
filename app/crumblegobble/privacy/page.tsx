import type { Metadata } from "next";
import CrumbleGobblePrivacy from "@/components/legal/CrumbleGobblePrivacy";

// 앱 스토어 등록용. 메뉴·푸터에는 링크하지 않는다 (주소만 스토어에 등록).
export const metadata: Metadata = {
  title: { absolute: "Crumble Gobble 개인정보처리방침 · Privacy Policy | Rad Science" },
  description: "Crumble Gobble 게임의 개인정보처리방침 / Privacy Policy for the game Crumble Gobble",
  alternates: { canonical: "/crumblegobble/privacy" },
  robots: { index: true, follow: true },
};

export default function CrumbleGobblePrivacyPage() {
  return <CrumbleGobblePrivacy />;
}
