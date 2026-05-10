import styles from './CardSection4.module.css'
interface Type2 {
    imge: string
    id: number
}
function CardSection4({ imge, id }: Type2) {
    return (
        <div className={styles.DivBaseCardSection4}>
            <img src={imge} alt={"imgCard " + `${id}`} className={styles.ImgBaseSection4} />
            <div className={styles.Div1}>
                <p className={styles.P1}>300000$</p>
                <p className={styles.P2}>Luxury Apartment in California</p>
            </div>
            <div className={styles.Div2}>
                <img src="/assets/imges/location2.png" alt="location" />
                <p>1901 Thornridge Cir. Shiloh, Hawaii 81063</p>
            </div>
        </div>
    )
}

export default CardSection4

