import type { Metadata } from "next";
import CoworkTerms from "@/components/legal/CoworkTerms";

// 구글 플레이 '서비스 약관 URL' 등록용 이용약관. 메뉴·푸터에는 링크하지 않는다 (주소만 스토어에 등록).
export const metadata: Metadata = {
  title: { absolute: "Cowork 이용약관 · Terms of Service | Rad Science" },
  description:
    "Cowork(직장동료) 앱 이용약관 / Terms of Service for the Cowork app / 利用規約 / 服务条款",
  alternates: { canonical: "/cowork/terms" },
  robots: { index: true, follow: true },
};

export default function CoworkTermsPage() {
  return <CoworkTerms />;
}
