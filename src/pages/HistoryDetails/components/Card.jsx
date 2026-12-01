import styles from './Card.module.css';


function Card({title, imageIcon, children}) {
    return <section className={styles.card}>
          {title && <h2 className={styles.cardTitle}>
            {imageIcon && <img src={imageIcon} alt="" />}
            {title}
          </h2>}
          {children}
        </section>
}

export default Card;