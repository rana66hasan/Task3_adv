import styles from './CardSection5.module.css'
interface typeImg {
    Img1: string;
    Img2: string;
    Img3: string;
}
function CardSection5({ Img1, Img2, Img3 }: typeImg) {
    return (
        <div className={styles.DivBaseCardSection5}>
            <img src={Img1} alt="img1Filter" />
            <img src={Img2} alt="img2Filter" />
            <img src={Img3} alt="img3Filter" />
        </div>
    )
}

export default CardSection5
