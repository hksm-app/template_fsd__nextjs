import { metadata } from "@app/metadata";
import { MainLayout } from "@widgets/main-layout";
import "@/app/styles/globals.css";

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
