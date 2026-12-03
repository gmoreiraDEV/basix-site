import type { Metadata } from "next";
import WellnessClient from "./wellness-client";

export const metadata: Metadata = {
  title: "Basix Wellness | Gestão inteligente para saúde e bem-estar",
  description: "Monte uma solução modular de gestão, automação e inteligência artificial para negócios de saúde e bem-estar.",
  alternates: { canonical: "https://basix-site-production.up.railway.app/wellness" },
  openGraph: {
    title: "Basix Wellness | Gestão inteligente para saúde e bem-estar",
    description: "Uma plataforma modular para negócios de saúde e bem-estar, desenhada para a rotina da sua operação.",
    url: "https://basix-site-production.up.railway.app/wellness",
    siteName: "Basix Digital",
    locale: "pt_BR",
    type: "website",
  },
};

export default function WellnessPage() {
  return <WellnessClient />;
}
