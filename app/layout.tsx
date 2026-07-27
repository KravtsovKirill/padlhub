import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "Первые пробные тренировки — Падл хАБ",
    description:
      "Расписание первых пробных тренировок по паделу в Москве и Санкт-Петербурге.",
    openGraph: {
      title: "Первые пробные тренировки",
      description:
        "Выберите удобную дату, клуб и тренера для знакомства с паделом.",
      type: "website",
      locale: "ru_RU",
      images: [{ url: imageUrl, width: 1734, height: 907 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Первые пробные тренировки",
      description: "Падел начинается здесь.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
