"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { homeForRole } from "@/lib/utils";
import { AppLoader } from "@/components/shared/Skeleton";

export default function HomePage() {
  const { loading, profileLoading, isAuthenticated, role, profile } = useAuth();
  const router = useRouter();
  const busy = loading || (isAuthenticated && !profile && profileLoading);

  useEffect(() => {
    if (busy) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    router.replace(homeForRole(role));
  }, [busy, isAuthenticated, role, router]);

  return (
    <AppLoader
      label="ResolveAI"
      sublabel="Routing you to your workspace..."
    />
  );
}
