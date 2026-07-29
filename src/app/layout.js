import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: 'LunaRithm',
  description: 'Lorem ipsum dolor sit amet',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}