import React, { useState } from "react";
import FileUpload from "./FileUpload";

interface UploadResult {
  url: string;
  fileId: string;
  name: string;
  size: number;
  height?: number;
  width?: number;
}

function VideoUploadForm() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishData, setPublishData] = useState({
    title: "",
    description: ""
  });

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadResult || !publishData.title || !publishData.description) return;

    setIsPublishing(true);
    try {
      const response = await fetch("/api/auth/video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: publishData.title,
          description: publishData.description,
          videoUrl: uploadResult.url,
          thumbnailUrl: uploadResult.url, // Using video URL as thumbnail for now
        }),
      });

      if (response.ok) {
        const result = await response.json();
        alert("Video published successfully!");
        // Reset form
        setUploadResult(null);
        setPublishData({ title: "", description: "" });
        setProgress(0);
      } else {
        const error = await response.json();
        alert(`Failed to publish: ${error.message}`);
      }
    } catch (error) {
      console.error("Publish error:", error);
      alert("Failed to publish video");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {!uploadResult ? (
      <div>
        <label className="block text-sm font-medium mb-2" htmlFor="video-upload">Video File</label>
        <FileUpload
          fileType="video"
          onSuccess={setUploadResult}
          onProgress={setProgress}
        />
        {progress > 0 && progress < 100 && (
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-[var(--primary)] h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 bg-green-100 text-green-800 rounded-lg">
            <h3 className="font-semibold mb-2">Upload Successful!</h3>
            <p className="text-sm">Your video has been uploaded. Now add details to publish it.</p>
          </div>
          
          <form onSubmit={handlePublish} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="title">
                Video Title *
              </label>
              <input
                type="text"
                id="title"
                value={publishData.title}
                onChange={(e) => setPublishData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter video title"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="description">
                Description *
              </label>
              <textarea
                id="description"
                value={publishData.description}
                onChange={(e) => setPublishData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter video description"
                rows={4}
                required
              />
            </div>
            
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isPublishing || !publishData.title || !publishData.description}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPublishing ? "Publishing..." : "Publish Video"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUploadResult(null);
                  setPublishData({ title: "", description: "" });
                  setProgress(0);
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Upload Another
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default VideoUploadForm;