import localFont from "next/font/local";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const poBoxSans = localFont({
  src: "./font/PO-Box Sans.woff2",
  variable: "--font-pobox-sans",
  display: "swap",
});

const helveticaExtended = localFont({
  src: "./font/Helvetica Neue Medium Extended.woff2",
  variable: "--font-helvetica-extended",
  display: "swap",
});

export const metadata = {
  title: "u-box",
  description: "High-contrast editorial strategy and system architecture empowering global brands with robust edge-native digital solutions.",
  keywords: ["Consultancy", "Editorial UI", "Half-Tone Matrix", "Enterprise Architecture", "U-box"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      cz-shortcut-listen="true"
      className={`${poBoxSans.variable} ${helveticaExtended.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-halftone font-body relative selection:bg-red-600 selection:text-white text-black">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
