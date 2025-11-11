import NavBar from "./NavBar";
import "./globals.css";

export const metadata = {
  title: "My Next.js 13 App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
