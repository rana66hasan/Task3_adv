import styles from './SectionHeader.module.css'

function SectionHeader() {
    return (
        <div className={styles.DivBaseHeader}>
            <div className={styles.DivPossitionHeader}>
                <div className={styles.oneDivHeader}>
                    <h1>Discover a place you will love to live</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.</p>
                </div>
                <div className={styles.DivSum}>
                    <div className={styles.DivSum1}>
                        <img src="/assets/imges/location.png" alt="img1" />
                        <div>
                            <p className={styles.DivNavP1}>Location</p>
                            <p className={styles.DivNavP2}>Ahmedabad, India</p>
                        </div>
                    </div>
                    <div className={styles.DivSum1}>
                        <img src="/assets/imges/dollar-circle.png" alt="img2" />
                        <div>
                            <p className={styles.DivNavP1}>Price</p>
                            <p className={styles.DivNavP2}>$1000 - $10,000</p>
                        </div>
                    </div>
                    <div className={styles.DivSum1}>
                        <img src="/assets/imges/house.png" alt="img3" />
                        <div>
                            <p className={styles.DivNavP1}>Type of Property</p>
                            <p className={styles.DivNavP2}>Apartment</p>
                        </div>
                    </div>
                </div>
            </div>
            <img src="/assets/imges/BackgroundImg.png" alt="imgHeader" className={styles.imgPossition} />
        </div>
    )
}

export default SectionHeader
