import { connectToDB } from "@/lib/db";
import Video from "@/models/Video";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { IVideo } from "@/models/Video";

export async function GET(request: NextRequest) {
  try {
    await connectToDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    let videos;
    if (id) {
      videos = await Video.find({ _id: id }).lean();
    } else {
      videos = await Video.find({}).sort({ createdAt: -1 }).lean();
    }
    return NextResponse.json({
      success: true,
      videos
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Failed to fetch videos"
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest){
    try {
        const session = await getServerSession(authOptions);
        if(!session){
            return NextResponse.json({
                success: false,
                message: "Unauthorized"
            }, {status: 401})
        }
        await connectToDB();
        const body: IVideo = await request.json()
        if(
            !body.title ||
            !body.description ||
            !body.videoUrl ||
            !body.thumbnailUrl
        ){
            return NextResponse.json({
                success: false,
                message: "All fields are required"
            }, {status: 400})
        }

        const videoData = {
            ...body,
            controls: body?.controls ?? true,
            transformation: body?.transformation ?? {
                height: 1920,
                width: 1080,
                quality: body?.transformation?.quality ?? 100,
            }
        }

        const newVideo = await Video.create(videoData);

        return NextResponse.json(newVideo, {status: 201})

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "Failed to create video"
        }, {status: 500})
    }
}