import { IVideo } from "@/models/Video";
export type VideoFormData = Omit<IVideo, "_id">

type fetchOptions = {
    method? :  "GET" | "POST" | "PUT" | "DELETE";
    headers?: Record<string, string>;
    body?: any;
    credentials?: Record<string, string>;
};

class ApiClient {
    private async fetch<T>(
        endpoint: string,
        options: fetchOptions = {}
    ) : Promise <T> {
        const {method = "Get", headers, body,}= options;
        const defaultHeaders = {
            "Content-Type": "application/json",...headers,
        }
       const response = await fetch(`/api${endpoint}`, {
            method,
            headers: defaultHeaders,
            body: body ? JSON.stringify(body) : undefined,
        })

        if(!response.ok){
            throw new Error(await response.text());
    }
    return response.json();
  }
  async getVideos(){
    return this.fetch("/video");
  }

  async createVideo(videoData: VideoFormData){
    return this.fetch("/video",{
        method: "POST",
        body: videoData
    });
}
}
export const apiClient = new ApiClient();


