import User from "@/models/User";
import  { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectToDB } from "./db";

export const authOptions: NextAuthOptions= {
   providers: [
     CredentialsProvider({
        name: "Credentials",
        credentials: {
            email: { label: "Email", type: "text" },
            password: { label: "Password", type: "password" },
        },
        async authorize(credentials){
            if(!credentials?.email || !credentials?.password){
                throw new Error("Invalid credentials");
            }
            try {
                await connectToDB();
                const user = await User.findOne({email: credentials.email});

                if(!user){
                    throw new Error("Invalid credentials");
                }

                const isValid = await bcrypt.compare(credentials.password, user.password);
                if(!isValid){
                    throw new Error("Invalid credentials");
                }
                
                return {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                }
            } catch (error) {
                console.log("Auth error", error);
                throw new Error("Invalid credentials");
            }
    
        }
    }),

  ],

  callbacks: {
    async jwt({token, user}){
        if(user){
            token.id = user.id;
        }
        return token;
    },
    async session({session,token}){
        if(session.user){
            session.user.id = token.id as string;
        }
        return session;
    }
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
}

// const handler = nextAuth(authOptions);

// export { handler as GET, handler as POST };
