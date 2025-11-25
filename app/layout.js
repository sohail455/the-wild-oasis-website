import { Children } from "react";
import Navigation from "./components/navigation";
import Logo from "./components/Logo";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Logo />
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
