import type { Metadata } from "next";
import CrumbleGobbleContact from "@/components/legal/CrumbleGobbleContact";

// 앱 스토어 등록용. 메뉴·푸터에는 링크하지 않는다 (주소만 스토어에 등록).
export const metadata: Metadata = {
  title: { absolute: "Crumble Gobble 고객지원 · Support | Rad Science" },
  description: "Crumble Gobble 게임 고객지원 / Support for the game Crumble Gobble",
  alternates: { canonical: "/crumblegobble/contact" },
  robots: { index: true, follow: true },
};

export default function CrumbleGobbleContactPage() {
  return <CrumbleGobbleContact />;
}
