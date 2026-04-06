import { updateWishlist } from "@/mongoose/locations/services";

interface WishlistArgs {
  location_id: string;
  user_id: string;
}

export const mutationResolvers = {
  addWishlist: async (
    _: any,
    { location_id, user_id }: WishlistArgs,
    context: any
  ) => {
    return await updateWishlist(location_id, user_id, "add");
  },

  removeWishlist: async (
    _: any,
    { location_id, user_id }: WishlistArgs,
    context: any
  ) => {
    return await updateWishlist(location_id, user_id, "remove");
  },
};