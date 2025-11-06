import "./globals.css";

export const metadata = {
  title: "Botbaz ? Automate, Engage, and Grow on WhatsApp",
  description: "Futuristic promo image generator for Botbaz.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
