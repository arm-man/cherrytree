import type { ReactNode } from "react";
import { AdminWordmark } from "./AdminWordmark";
import styles from "./admin.module.css";

export const runtime = "nodejs";

export default function AdminPeopleLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className={`page-shell ${styles.admin}`} data-theme="admin">
      <AdminWordmark />
      {children}
    </main>
  );
}
