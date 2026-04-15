import { updateWishlist } from "@/mongoose/locations/services";
import { authGuard } from "@/middleware/auth-guards";
import { JWT } from "next-auth/jwt";

interface WishlistArgs {
  location_id: string;
  user_id: string;
}
interface contextInterface {
  token?: JWT;
}

export const mutationResolvers = {
  addWishlist: async (
    _: any,
    { location_id, user_id }: WishlistArgs,
    context: contextInterface
  ) => {
    const guard = authGuard(
      { location_id, user_id },
      context
    );

    if (guard !== true) return guard;

    return await updateWishlist(location_id, user_id, "add");
  },

  removeWishlist: async (
    _: any,
    { location_id, user_id }: WishlistArgs,
    context: contextInterface
  ) => {
    const guard = authGuard(
      { location_id, user_id },
      context
    );

    if (guard !== true) return guard;

    return await updateWishlist(location_id, user_id, "remove");
  },
};