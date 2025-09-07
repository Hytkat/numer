import { ConnectOptions } from "mongoose";

declare global {
    var mongoose: {
        connection: Connections | null;
        promise: Promise<Connections> | null;
    }
}
export {};