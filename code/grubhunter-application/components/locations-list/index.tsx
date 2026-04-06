import LocationsListItem from "../locations-list-item";
import styles from "./index.module.css";
import { LocationType } from "@/mongoose/locations/schema";

interface Props {
  locations: LocationType[];
}

const LocationsList = ({ locations }: Props) => {
  return (
    <ul className={styles.root}>
      {locations.map((loc) => (
        <LocationsListItem
          key={loc.location_id}
          location={loc}
        />
      ))}
    </ul>
  );
};

export default LocationsList;