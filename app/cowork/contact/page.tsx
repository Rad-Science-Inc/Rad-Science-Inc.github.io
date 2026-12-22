import type { Metadata } from "next";
import CoworkContact from "@/components/legal/CoworkContact";

// 앱 스토어 '지원 URL' 등록용 고객지원 페이지. 회사 문의(/contact)와 따로다.
// 메뉴·푸터에는 링크하지 않는다 (주소만 스토어에 등록).
export const metadata: Metadata = {
  title: { absolute: "Cowork 고객지원 · Support | Rad Science" },
  description: "Cowork(직장동료) 앱 고객지원 / Support for the Cowork app / サポート / 支持",
  alternates: { canonical: "/cowork/contact" },
  robots: { index: true, follow: true },
};

export default function CoworkContactPage() {
  return <CoworkContact />;
}
