"use client";

import { useEffect } from "react";

export default function ConvertPage() {
  useEffect(() => {
    // Redirect to the main app page which has working PDF extraction
    window.location.href = "/app";
  }, []);
  
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
        <p>Taking you to the PDF converter</p>
      </div>
    </div>
  );
}
