"use client";
import { ImageKitProvider } from "@imagekit/next";
import { SessionProvider } from "next-auth/react";
import { NotificationProvider } from "./Notification";

const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;
export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider refetchInterval={5 * 60}>
            <ImageKitProvider urlEndpoint={process.env.IMAGEKIT_URL_ENDPOINT}>
                <NotificationProvider>
                    {children}
                </NotificationProvider>
            </ImageKitProvider>
        </SessionProvider>
    );
}

