import Head from "next/head";
import { GetStaticProps } from "next";
import LocationsList from "@/components/locations-list";
import { findAllLocations } from "@/mongoose/locations/services";
import dbConnect from "@/middleware/db-connect";
import { LocationType } from "@/mongoose/locations/schema";

interface Props {
  locations: string;
}

const Home = ({ locations }: Props) => {
  const parsedLocations: LocationType[] = JSON.parse(locations);

  const pageTitle = "All Locations";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <h1>{pageTitle}</h1>
      <LocationsList locations={parsedLocations} />
    </>
  );
};

export default Home;

export const getStaticProps: GetStaticProps = async () => {
  await dbConnect();

  const locations = await findAllLocations();

  return {
    props: {
      locations: JSON.stringify(locations),
    },
  };
};
