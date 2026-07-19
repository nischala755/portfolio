"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function AnalyticsTracker() { const path = usePathname(); useEffect(() => { void fetch(`${apiUrl}/api/v1/analytics/page-views`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path, referrer_host: document.referrer ? new URL(document.referrer).host : null }), keepalive: true }).catch(() => undefined); }, [path]); return null; }
