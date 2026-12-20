"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, isAdmin, safeEqual, sessionToken } from "@/lib/admin-auth";
import { ensureSchema, getSql } from "@/lib/db";

export async function login(formData: FormData) {
  const pw = process.env.ADMIN_PASSWORD ?? "";
  const given = String(formData.get("password") ?? "");
  if (pw.length >= 12 && safeEqual(given, pw)) {
    (await cookies()).set(ADMIN_COOKIE, sessionToken(pw), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/admin",
      maxAge: 60 * 60 * 24 * 30,
    });
    redirect("/admin");
  }
  redirect("/admin?error=1");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin");
}

export async function addRevenue(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const sql = getSql();
  if (!sql) redirect("/admin");
  const day = String(formData.get("day") ?? "");
  const source = String(formData.get("source") ?? "").trim().slice(0, 60);
  const dollars = Number(formData.get("amount"));
  const note = String(formData.get("note") ?? "").trim().slice(0, 200) || null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !source || !Number.isFinite(dollars) || Math.abs(dollars) > 1_000_000) {
    redirect("/admin?error=revenue");
  }
  await ensureSchema(sql);
  await sql`INSERT INTO revenue (day, source, amount_cents, note)
    VALUES (${day}, ${source}, ${Math.round(dollars * 100)}, ${note})`;
  redirect("/admin?saved=1");
}

export async function deleteRevenue(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const sql = getSql();
  const id = Number(formData.get("id"));
  if (sql && Number.isInteger(id)) await sql`DELETE FROM revenue WHERE id = ${id}`;
  redirect("/admin");
}
