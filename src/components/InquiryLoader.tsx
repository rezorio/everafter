"use client";

import dynamic from "next/dynamic";

// The saved answers live in the browser, so the form is not server rendered.
export const InquiryLoader = dynamic(() => import("@/components/InquiryForm"), {
  ssr: false,
  loading: () => (
    <div aria-busy="true" aria-label="Loading the inquiry form">
      <div className="skeleton h-16 max-w-2xl" />
      <div className="skeleton mt-10 h-72" />
    </div>
  ),
});
