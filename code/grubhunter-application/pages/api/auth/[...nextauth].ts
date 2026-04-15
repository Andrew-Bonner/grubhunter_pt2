import NextAuth, { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import type { NextApiRequest, NextApiResponse } from "next";
import { createHash } from "crypto";

function generateUserId(value: string): string {
  const hashedValue = createHash("sha256")
    .update(value)
    .digest("hex");

  return hashedValue;
}

export default async function auth(
  req: NextApiRequest,
  res: NextApiResponse
) {
  return await NextAuth(req, res, {
    providers: [
      GitHubProvider({
        clientId: process.env.GITHUB_CLIENT_ID as string,
        clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
      }),
    ],

    callbacks: {
      async jwt({ token }) {
        if (token.email && !token.fdlst_private_userId) {
          token.fdlst_private_userId = generateUserId(token.email);
        }
        return token;
      },
      async session({ session }) {
        if (
          session.user?.email &&
          !session.user.fdlst_private_userId
        ) {
          session.user.fdlst_private_userId = generateUserId(
            session.user.email
          );
        }
        return session;
      },
    },
  });
}