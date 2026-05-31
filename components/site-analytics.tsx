"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent({ type: "page_view", path: pathname });
  }, [pathname]);

  return null;
}

