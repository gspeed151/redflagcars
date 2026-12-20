import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EmailSignup } from "@/components/EmailSignup";
import { Sidebar } from "@/components/Sidebar";
import { getAllYearParams } from "@/lib/catalog";
import { VinForm } from "./VinForm";

export const metadata: Metadata = {
  title: "Free VIN recall check and decoder",
  description:
    "Enter any VIN to decode the year, make, model and engine and see every safety recall issued for it, straight from the NHTSA government database. Free, no sign-up.",
  alternates: { canonical: "/vin-check" },
};

export default function VinCheckPage() {
  const guideKeys = getAllYearParams().map((p) => `/cars/${p.make}/${p.model}/${p.year}`);
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/vin-check", label: "VIN recall check" }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Free VIN recall check</h1>
      <p className="mt-2 max-w-2xl text-stone-700">
        Type in the 17-character VIN from the dashboard (look through the windshield on the driver&apos;s
        side) or the driver door jamb. We decode it and pull every safety recall from the U.S.
        government&apos;s NHTSA database. Free, no sign-up, and we don&apos;t store VINs.
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <VinForm guideKeys={guideKeys} />
          <AdSlot />
          <EmailSignup />
        </div>
        <Sidebar />
      </div>
    </>
  );
}
