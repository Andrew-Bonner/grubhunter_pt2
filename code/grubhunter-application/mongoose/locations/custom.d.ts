import mongoose from "mongoose";
import { DefaultSession } from "next-auth";

declare global {
  var mongoose:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

declare module "next-auth" {
  interface Session {
    user: {
      fdlst_private_userId: string;
    } & DefaultSession["user"]; 
  }
}

export declare type FilterLocationType = 
{
    location_id: string | string[];
};

export declare type FilterWishlistType = 
{
    on_wishlist: 
    {
        $in: string[];
    }
};