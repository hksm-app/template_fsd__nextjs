import { HikasamiSans } from "@hikasami/font";
import styles from "./MainLayout.module.css";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${HikasamiSans.className}`}>
      <body className={styles.mainLayout}>
        {children}
      </body>
    </html>
  );
}
