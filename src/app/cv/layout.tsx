import type { Metadata, Viewport } from "next";
import "./cv.css";

export const metadata: Metadata = {
  title: "Marc Anglés Castillo - CV",
  description: "Curriculum Vitae of Marc Anglés, Game Developer.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function CVLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
