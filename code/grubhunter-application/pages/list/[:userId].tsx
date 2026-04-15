import { GetServerSideProps } from "next";
import { useSession } from "next-auth/react";
import Head from "next/head";

import { LocationType } from "@/mongoose/locations/schema";
import LocationList from "../../components/locations-list";
import { onUserWishlist } from "@/mongoose/locations/services";

interface Props {
  locations: LocationType[];
  userId: string;
}

export default function WishlistPage({ locations, userId }: Props) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.fdlst_private_userId;
  const isOwnList = currentUserId === userId;

  const pageTitle = isOwnList
    ? "Your Wish List"
    : "User Wish List";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <main>
        <h1>{pageTitle}</h1>

        {locations.length === 0 ? (
          <p>
            {isOwnList
              ? "You have no saved locations yet."
              : "This user has no saved locations."}
          </p>
        ) : (
          <LocationList locations={locations} />
        )}
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  try {
    const { userId } = context.query;

    if (!userId || typeof userId !== "string") {
      return {
        props: {
          locations: [],
          userId: "",
        },
      };
    }
    const locations = await onUserWishlist(userId);

    return {
      props: {
        locations: JSON.parse(JSON.stringify(locations)),
        userId,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      props: {
        locations: [],
        userId: "",
      },
    };
  }
};