import { queryResolvers } from "./locations/queries";
import { mutationResolvers } from "./locations/mutations";

export const resolvers = {
  Query: {
    allLocations: queryResolvers.allLocations,
    locationsById: queryResolvers.locationsById,
    onUserWishlist: queryResolvers.onUserWishlist,
  },
  Mutation: {
    addWishlist: mutationResolvers.addWishlist,
    removeWishlist: mutationResolvers.removeWishlist,
  },
};