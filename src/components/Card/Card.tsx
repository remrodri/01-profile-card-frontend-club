import styles from "./Card.module.css";
import perfil from "../../assets/perfil.jpeg";
import facebook from "../../assets/facebook.svg";
import linkedin from "../../assets/linkedin-icon.svg";
import x from "../../assets/x.svg";

const Card: React.FC = () => {
  return (
    <div className={styles.Card}>
      <div className={styles.Card__header}>
        <img
          src={perfil}
          alt="perfil image"
          className={styles.Card__header__img}
        />
      </div>
      <div className={styles.Card__header__badge}>
        <span className={styles.Card__header__badge__text}>
          Rembert Rodrigo
        </span>
        <span className={styles.Card__header__badge__text}>Bolivia, CBBA</span>
      </div>
      <div className={styles.Card__body}>
        <p className={styles.Card__body__text}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text
          ever since the 1500s.
        </p>
      </div>
      <div className={styles.Card__footer}>
        <img src={x} alt="x" />
        <img src={linkedin} alt="linkedin" />
        <img src={facebook} alt="facebook" />
      </div>
    </div>
  );
};

export default Card;
