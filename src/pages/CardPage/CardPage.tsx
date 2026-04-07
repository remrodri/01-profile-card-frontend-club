import styles from "./CardPage.module.css";
import Card from "../../components/Card/Card";

const CardPage: React.FC = () => {
  return (
    <div className={styles.CardPage}>
      <Card />
    </div>
  );
};

export default CardPage;
