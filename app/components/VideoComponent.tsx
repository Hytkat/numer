import { IKVideo } from "imagekitio-next";
import Link from "next/link";
import { IVideo } from "@/models/Video";

export default function VideoComponent({ video }: { video: IVideo }) {
  return (
    <div className="card bg-white dark:bg-[#18181b] shadow hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden border border-[var(--input-border)]">
      <figure className="relative px-4 pt-4">
        <Link href={`/videos/${video._id}`} className="relative group w-full">
          <div
            className="rounded-xl overflow-hidden relative w-full"
            style={{ aspectRatio: "9/16" }}
          >
            <IKVideo
              path={video.videoUrl}
              transformation={[
                {
                  height: "1920",
                  width: "1080",
                },
              ]}
              controls={video.controls}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
      </figure>

      <div className="card-body p-4">
        <Link
          href={`/videos/${video._id}`}
          className="hover:opacity-80 transition-opacity"
        >
          <h2 className="card-title text-lg font-semibold mb-1 text-[var(--foreground)] dark:text-[var(--foreground)]">
            {video.title}
          </h2>
        </Link>

        <p className="text-sm text-base-content/70 line-clamp-2 dark:text-gray-400">
          {video.description}
        </p>
      </div>
    </div>
  );
}