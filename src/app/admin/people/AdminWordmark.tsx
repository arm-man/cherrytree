"use client";

import { useSearchParams } from "next/navigation";
import { adminPeopleUrl, parseAdminRowFilter } from "./admin-display";

export function AdminWordmark() {
  const params = useSearchParams();
  const returnUrl = adminPeopleUrl(
    "/admin/people",
    params.get("search") ?? "",
    parseAdminRowFilter(params.get("type")),
    params.get("ancestors") === "true",
  );

  return (
    <a href={returnUrl} className="wordmark" aria-label="Cherry Tree admin home">
      <span className="wordmark-label">
        Cherry <span>Tree</span>
      </span>
    </a>
  );
}
