import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ဓမ္မပိယ ဘုန်းတော်ကြီးသင် ပညာရေးကျောင်း",
  description: "ဓမ္မပိယ ဘုန်းတော်ကြီးသင် ပညာရေးကျောင်း၏ ပင်မဝက်ဘ်ဆိုက်"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my">
      <body>{children}</body>
    </html>
  );
}
