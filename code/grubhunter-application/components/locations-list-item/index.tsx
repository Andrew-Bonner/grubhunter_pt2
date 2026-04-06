import Link from "next/link";
import { LocationType } from "@/mongoose/locations/schema";

interface Props {
  location: LocationType;
}

const LocationsListItem = ({ location }: Props) => {
  return (
    <li>
      <Link href={`/location/${location.location_id}`}>
        <h2>{location.name}</h2>
        <small>
          {location.cuisine} - {location.borough}
        </small>
      </Link>
    </li>
  );
};

export default LocationsListItem;