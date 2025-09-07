import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface VideoCardProps {
  video: {
    _id: string;
    title: string;
    videoUrl: string;
    thumbnailUrl: string;
  };
}

export default function VideoCard({ video }: VideoCardProps) {
  const [imageError, setImageError] = useState(false);

  if (!video.videoUrl || !video.thumbnailUrl) {
    return null;
  }

  return (
    <Link href={`/video/${video._id}`}>
      <div className="border rounded-lg overflow-hidden">
        {imageError ? (
          <div className="w-full aspect-video bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">Video Preview Unavailable</span>
          </div>
        ) : (
          <div className="relative aspect-video">
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
            />
          </div>
        )}
        <div className="p-4">
          <h3 className="font-semibold">{video.title}</h3>
        </div>
      </div>
    </Link>
  );
}