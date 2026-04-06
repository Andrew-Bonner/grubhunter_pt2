import { GetServerSideProps } from "next";
import LocationDetails from "../../components/location-details";
import { LocationType } from "../../mongoose/locations/schema";
import dbConnect from "../../middleware/db-connect";
import LocationModel from "../../mongoose/locations/model";

interface Props {
  location: LocationType;
}

export default function LocationPage({ location }: Props) {
  return (
    <div>
      <h1>{location.name}</h1>
      <LocationDetails location={location} />
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { location_id } = context.params as { location_id: string };

  await dbConnect();

  const location = await LocationModel.findOne({
    location_id: location_id,
  }).lean();

  if (!location) {
    return { notFound: true };
  }

  return {
    props: {
      location: JSON.parse(JSON.stringify(location)),
    },
  };
};