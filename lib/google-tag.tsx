"use client";
import React from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const Google: React.FC = () => {
  const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID as string;
//  const GTM_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID as string;

  return (
    <>
      <GoogleAnalytics gaId={GA_ID} />
    </>
  );
};

export default Google;
