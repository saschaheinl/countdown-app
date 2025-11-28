import "./globals.css";

export const metadata = {
  title: "Liveticker: EM Team Qualification 2025",
  description: "A clean countdown to a specific moment in time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
