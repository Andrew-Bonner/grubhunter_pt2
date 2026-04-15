import React, { useEffect, useState } from "react";
import styles from "./index.module.css";
import { LocationType } from "../../mongoose/locations/schema";
import { useSession } from "next-auth/react";
import Button from "../button";
interface WishlistInterface {
  locationId: string;
  userId: string;
}

interface LocationDetailsProps {
  location: LocationType;
}

const LocationDetails = ({ location }: LocationDetailsProps) => {
  const { data: session } = useSession();

  const [onWishlist, setOnWishlist] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const userId = session?.user?.fdlst_private_userId;

    if (userId && location?.on_wishlist) {
      setOnWishlist(location.on_wishlist.includes(userId));
    }
  }, [session, location]);

  const wishlistAction = async ({
    locationId,
    userId,
  }: WishlistInterface) => {
    if (loading) return;

    setLoading(true);

    try {
      const mutation = onWishlist
        ? "removeWishlist"
        : "addWishlist";

      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: `
            Mutation ${mutation}($locationId: String!, $userId: String!) {
              ${mutation}(location_id: $locationId, user_id: $userId) {
                location_id
              }
            }
          `,
        }),
      });

      if (response.ok) {
        setOnWishlist(!onWishlist);
      }
    } catch (error) {
      console.error("Wishlist error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!location) return null;

  return (
    <ul className={styles.root}>
      <li><strong>Address:</strong> {location.address}</li>
      <li><strong>Zipcode:</strong> {location.zipcode}</li>
      <li><strong>Borough:</strong> {location.borough}</li>
      <li><strong>Cuisine:</strong> {location.cuisine}</li>
      <li><strong>Grade:</strong> {location.grade}</li>

      {session?.user?.fdlst_private_userId && (
        <li>
          <Button
            variant={onWishlist ? "outline" : "blue"}
            disabled={loading}
            clickHandler={() =>
              wishlistAction({
                locationId: location._id,
                userId: session.user.fdlst_private_userId,
              })
            }
          >
            {onWishlist
              ? "Remove from your Wishlist"
              : "Add to your Wishlist"}
          </Button>
        </li>
      )}
    </ul>
  );
};

export default LocationDetails;