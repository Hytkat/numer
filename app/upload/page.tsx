"use client";

import VideoUploadForm from "../components/VideoUploadForm";

export default function VideoUploadPage() {
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white dark:bg-[#18181b] rounded-xl shadow-lg p-8 border border-[var(--input-border)]">
        <h1 className="text-3xl font-bold mb-8 text-center">Upload New Reel</h1>
        <VideoUploadForm />
      </div>
    </div>
  );
}