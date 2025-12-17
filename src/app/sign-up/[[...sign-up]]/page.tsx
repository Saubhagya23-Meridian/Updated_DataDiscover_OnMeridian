"use client";

import { SignUp } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";

export default function Page() {
  const searchParams = useSearchParams();
  const industry = searchParams.get("industry");
  return <SignUp unsafeMetadata={{ industry }} />;
}
