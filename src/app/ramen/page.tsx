import React from "react";
import { getShops } from "@/features/ramen/service/get-shops";
import { RESULT_NG } from "@/utils/result";
import { ja } from "@/shared/lang/ja";
import Link from "next/link";
import Image from "next/image";

export default async function RamenPage() {
  const res = await getShops(undefined);

  if (res.kind === RESULT_NG) {
    return (
      <main>
        <h1>{ja.app.ramen.title}</h1>
        <p>Error: {res.err?.message ?? "Unknown"}</p>
        <Link href="/">{ja.app.home.title}</Link>
      </main>
    );
  }

  const shops = res.value;

  return (
    <main>
      <h1>{ja.app.ramen.title}</h1>
      <div>
        <Link href="/">{ja.app.home.title}</Link>
      </div>
      <ul>
        {shops.map((s) => (
          <li key={s.id} style={{ marginBottom: 16 }}>
            {s.image.kind === "some" ? (
              <Image
                src={s.image.value}
                alt={s.name}
                width={160}
                height={120}
                // If you use external domains, ensure next.config.js allows it
              />
            ) : null}
            <div>
              <strong>{s.name}</strong>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
