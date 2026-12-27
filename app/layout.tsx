import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";

const poppine = Poppins({
    variable:"--font-poppins",
    subsets:["latin"],
    weight:["300","400","500","600","700","800"]
})
export const metadata: Metadata = {
  title: "Portfolio",
  description: "My Project Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppine.className} h-full antialiased`}
    >
      <body className="container min-h-screen flex flex-col">
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
