import { connectToDB } from "../lib/db";
import Video, { IVideo } from "../models/Video";
import axios, { AxiosError } from "axios";
import { Types } from "mongoose";

async function checkUrlAccessible(url: string): Promise<boolean> {
  try {
    await axios.head(url);
    return true;
  } catch (error) {
    return false;
  }
}

async function cleanupVideos() {
  try {
    await connectToDB();
    const videos = await Video.find({}).lean() as IVideo[];
    let removedCount = 0;
    
    for (const video of videos) {
      const videoId = new Types.ObjectId(video._id);
      
      if (!video.videoUrl || !video.thumbnailUrl) {
        console.log(`Removing video with missing URLs: ${videoId}`);
        await Video.findByIdAndDelete(videoId);
        removedCount++;
        continue;
      }

      const [videoExists, thumbnailExists] = await Promise.all([
        checkUrlAccessible(video.videoUrl),
        checkUrlAccessible(video.thumbnailUrl)
      ]);

      if (!videoExists || !thumbnailExists) {
        console.log(`Removing video with invalid URLs: ${videoId}`);
        await Video.findByIdAndDelete(videoId);
        removedCount++;
      }
    }
    
    console.log(`Cleanup completed. Removed ${removedCount} invalid videos.`);
    process.exit(0);
  } catch (error) {
    console.error('Cleanup failed:', error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
}

// Run the cleanup
cleanupVideos().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});