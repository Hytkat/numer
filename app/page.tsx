"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Play,
  Upload,
  Users,
  TrendingUp,
  Heart,
  MessageCircle,
  Share,
  MoreVertical,
  Search,
  Home as HomeIcon,
  Compass,
  Flame,
  Clock,
  ThumbsUp,
  User,
} from "lucide-react";
import VideoPlayer from "./components/VideoPlayer";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface Video {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const { data: session } = useSession();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/auth/video");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setVideos(data.videos);
        } else {
          setError(data.message || "Failed to fetch videos");
        }
      } else {
        setError("Failed to fetch videos");
      }
    } catch (error) {
      console.error("Error fetching videos:", error);
      setError("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  };

  const handleVideoClick = (video: Video) => {
    router.push(`/video/${video._id}`);
  };

  const closeVideoPlayer = () => {
    setSelectedVideo(null);
  };

  // Mock data for fallback when no videos are available
  const mockVideos = [
    {
      _id: "1",
      title: "Amazing AI Video Creation",
      description: "Learn how to create stunning videos with AI technology",
      videoUrl:
        "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      thumbnailUrl: "https://picsum.photos/400/225?random=1",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      _id: "2",
      title: "How to Create Viral Content",
      description: "Master the art of creating viral video content",
      videoUrl:
        "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
      thumbnailUrl: "https://picsum.photos/400/225?random=2",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const displayVideos = videos.length > 0 ? videos : mockVideos;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Play className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              VideoAI
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search videos..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/upload"
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full font-medium transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload
            </Link>
            {!session && (
              <Link
                href="/login"
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen sticky top-16">
          <div className="p-4">
            <nav className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-3 px-4 py-3 text-gray-900 dark:text-white bg-blue-50 dark:bg-blue-900/20 rounded-xl font-medium"
              >
                <HomeIcon className="w-5 h-5" />
                Home
              </Link>
              <Link
                href="/trending"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors duration-200"
              >
                <Flame className="w-5 h-5" />
                Trending
              </Link>
              <Link
                href="/explore"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors duration-200"
              >
                <Compass className="w-5 h-5" />
                Explore
              </Link>
              <Link
                href="/recent"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors duration-200"
              >
                <Clock className="w-5 h-5" />
                Recent
              </Link>
            </nav>

            {/* Categories */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="space-y-1">
                {[
                  "Technology",
                  "Entertainment",
                  "Education",
                  "Gaming",
                  "Music",
                  "Sports",
                  "Comedy",
                  "News",
                ].map((category) => (
                  <Link
                    key={category}
                    href={`/category/${category.toLowerCase()}`}
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to VideoAI
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Discover amazing videos created with AI technology
            </p>
          </div>

          {/* Featured Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {videos.length > 0 ? "Your Videos" : "Sample Videos"}
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden animate-pulse"
                  >
                    <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
                <button
                  onClick={fetchVideos}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Try Again
                </button>
              </div>
            ) : (
              /* Video Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayVideos.map((video) => (
                  <div
                    key={video._id}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02] cursor-pointer"
                    onClick={() => handleVideoClick(video)}
                  >
                    {/* Thumbnail */}
                    <div className="relative">
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        width={400}
                        height={225}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          // Fallback to a solid color if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.backgroundColor = "#f3f4f6";
                          target.style.display = "flex";
                          target.style.alignItems = "center";
                          target.style.justifyContent = "center";
                          target.style.color = "#6b7280";
                          target.style.fontSize = "14px";
                          target.style.fontWeight = "500";
                          target.src = "";
                          target.alt = "Image failed to load";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                          <Play className="w-6 h-6 text-gray-900 ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {video.title.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 mb-1">
                            {video.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 line-clamp-2">
                            {video.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>
                              {new Date(video.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200">
                            <Heart className="w-4 h-4" />
                            <span className="text-xs">0</span>
                          </button>
                          <button className="flex items-center gap-1 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200">
                            <MessageCircle className="w-4 h-4" />
                            <span className="text-xs">0</span>
                          </button>
                        </div>
                        <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200">
                          <Share className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Call to Action Banner at the bottom */}
          {!session && (
            <div className="text-center py-12">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Start Creating Amazing Videos
                </h3>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  Join thousands of creators and share your stories with our
                  AI-powered video platform
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/register"
                    className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    href="/upload"
                    className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
                  >
                    Upload Video
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
          creator="Video Creator"
          views="0"
          likes="0"
          comments="0"
          onClose={closeVideoPlayer}
        />
      )}
    </div>
  );
}
