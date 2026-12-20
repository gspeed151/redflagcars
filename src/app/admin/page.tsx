import type { Metadata } from "next";
import { Suspense } from "react";
import { Dashboard } from "./Dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage(props: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="text-stone-500">Loading dashboard…</p>}>
      <Dashboard searchParams={props.searchParams} />
    </Suspense>
  );
}
