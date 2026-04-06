import {
  findAllLocations,
  findLocationsById,
  onUserWishlist,
} from "@/mongoose/locations/services";

export const queryResolvers = {
  allLocations: async () => {
    return await findAllLocations();
  },

  locationsById: async (_: any, { location_ids }: { location_ids: string[] }) => {
    return await findLocationsById(location_ids);
  },

  onUserWishlist: async (_: any, { user_id }: { user_id: string }) => {
    return await onUserWishlist(user_id);
  },
};