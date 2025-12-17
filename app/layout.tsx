import "./globals.css";

export const metadata = {
  title: "“Biên giới mềm” – Tự chủ hay phụ thuộc?",
  description: "Presentation website - Marxist-Leninist Political Economy (2021) tr. 260-268",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
