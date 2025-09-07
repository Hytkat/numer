"use client";

import {
    ImageKitAbortError,
    ImageKitInvalidRequestError,
    ImageKitServerError,
    ImageKitUploadNetworkError,
    upload,
} from "@imagekit/next";
import { useState } from "react";

interface FileUploadProps {
    onSuccess: (result: any) => void;
    onProgress?: (progress: number) => void;
    fileType?: "image" | "video";
}

const FileUpload = ({ onSuccess, onProgress, fileType }: FileUploadProps) => {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const validateFile = (file: File) => {
        if (fileType === "video") {
            if (!file.type.startsWith("video/")) {
                setError("Invalid video file");
                return false;
            }
            if (file.size > 100 * 1024 * 1024) {
                setError("File size must be less than 100MB");
                return false;
            }
            if (file.size === 0) {
                setError("No file selected");
                return false;
            }
        }
        return true;
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !validateFile(file)) return;

        setUploading(true);
        setError(null);
        try {
            const authRes = await fetch("/api/auth/imagekit-auth");
            if (!authRes.ok) {
                throw new Error(`Auth failed: ${authRes.status}`);
            }
            const authData = await authRes.json();
            
            console.log("Auth response:", authData); // Debug log
            
            if (!authData.token || !authData.signature || !authData.expire || !authData.publicKey) {
                throw new Error("Missing authentication parameters");
            }
            
            const res = await upload({
                expire: authData.expire,
                token: authData.token,
                signature: authData.signature,
                publicKey: authData.publicKey,
                file,
                fileName: file.name,
                onProgress: (event) => {
                    if (event.lengthComputable && onProgress) {
                        const percent = (event.loaded / event.total) * 100;
                        onProgress(Math.round(percent));
                    }
                },
            });
            onSuccess(res);
        } catch (error) {
            console.error("Upload error:", error);
            setError(error instanceof Error ? error.message : "An error occurred while uploading the file");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <input
                type="file"
                accept={fileType === "video" ? "video/*" : "image/*"}
                onChange={handleFileChange}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--primary)] file:text-white hover:file:bg-[var(--primary-hover)]"
            />
            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default FileUpload;