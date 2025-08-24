import { useSelector } from "react-redux";
import CamperCard from "../components/CamperCard";
import styles from "./Favorites.module.css";

export default function FavoritesPage() {
  const favIds = useSelector((state) => state.favorites?.ids ?? []);
  const campersRaw = localStorage.getItem("allCampers");
  const campers = campersRaw ? JSON.parse(campersRaw) : [];

  const favoriteCampers = campers.filter((camper) =>
    favIds.includes(String(camper.id))
  );

  return (
    <section className={styles.favorites}>
      <h2 className={styles.title}>Your Favorites</h2>

      {favoriteCampers.length === 0 ? (
        <p className={styles.empty}>You haven’t added any campers yet.</p>
      ) : (
        <ul className={styles.list} role="list">
          {favoriteCampers.map((camper) => (
            <li key={camper.id} className={styles.item}>
              <CamperCard camper={camper} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
