import type { Metadata } from "next";
import CoworkPrivacy from "@/components/legal/CoworkPrivacy";

// 앱스토어/구글플레이 등록용 개인정보처리방침. 메뉴·푸터에는 링크하지 않는다 (주소만 스토어에 등록).
export const metadata: Metadata = {
  title: { absolute: "Cowork 개인정보처리방침 · Privacy Policy | Rad Science" },
  description:
    "Cowork(직장동료) 앱의 개인정보처리방침 / Privacy Policy for the Cowork app / プライバシーポリシー / 隐私政策",
  alternates: { canonical: "/cowork/privacy" },
  robots: { index: true, follow: true },
};

export default function CoworkPrivacyPage() {
  return <CoworkPrivacy />;
}
