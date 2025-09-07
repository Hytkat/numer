import { notFound } from "next/navigation";

// 1. Define a type for the video object for better type safety
interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  createdAt: string;
}

// Update the function to return a Promise of a Video or null
export async function getVideo(id: string): Promise<Video | null> {
  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  try {
    const res = await fetch(`${baseUrl}/api/auth/video?id=${id}`, {
      // 2. Use time-based revalidation instead of "no-store" for better performance
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`Failed to fetch video ${id}:`, res.statusText);
      return null;
    }

    const data = await res.json();
    if (!data.success || !data.videos || !data.videos.length) {
      return null;
    }
    // The API response is now strongly typed
    return data.videos[0];
  } catch (error) {
    console.error("Error in getVideo:", error);
    return null;
  }
}

export default async function VideoPage({
  params,
}: {
  params: { id: string };
}) {
  const video = await getVideo(params.id);

  if (!video) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <video
          src={video.videoUrl}
          controls
          className="w-full rounded-lg mb-4 bg-black"
          poster={video.thumbnailUrl}
        />
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
          {video.title}
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-2">
          {video.description}
        </p>
        <div className="text-xs text-gray-400 mb-2">
          Uploaded: {new Date(video.createdAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
