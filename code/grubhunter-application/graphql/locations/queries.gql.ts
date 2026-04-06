import { gql } from "graphql-tag";

export const locationQueries = gql`
  type Query {
    allLocations: [Location]
    locationsById(location_ids: [String]!): [Location]
    onUserWishlist(user_id: String!): [Location]
  }
`;