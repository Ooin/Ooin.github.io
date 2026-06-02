import type { Metadata } from "next";
import "./cv.css";

export const metadata: Metadata = {
  title: "Marc Anglés Castillo - CV",
  description: "Curriculum Vitae of Marc Anglés, Game Developer.",
};

export default function CVLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
