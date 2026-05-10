import CardSection5 from '../CardSection5/CardSection5'
import styles from './Section5.module.css'
import { useState } from "react"


function Section5() {
    const [select, setSelect] = useState("Residential Property")

    const DataImg = [
        {
            category: "Residential Property",
            Img1: "/assets/imges/filterImg1.jpg",
            Img2: "/assets/imges/filterImg2.jpg",
            Img3: "/assets/imges/filterImg3.jpg"
        },
        {
            category: "Commercial Property",
            Img1: "/assets/imges/im3Section4.png",
            Img2: "/assets/imges/im2Section4.png",
            Img3: "/assets/imges/im1Section4.png"
        },
        {
            category: "Agriculture Property",
            Img1: "/assets/imges/im4Section4.png",
            Img2: "/assets/imges/im5Section4.png",
            Img3: "/assets/imges/im6Section4.png"
        },
        {
            category: "Industrial Property",
            Img1: "/assets/imges/im3Section4.png",
            Img2: "/assets/imges/filterImg2.jpg",
            Img3: "/assets/imges/im4Section4.png"
        }
    ]
    const TaPs = ["Residential Property", "Commercial Property", "Agriculture Property", "Industrial Property"]
    const filter = DataImg.filter((c) => c.category === select)
    return (
        <div className={styles.DivBaseSection5}>
            <div className={styles.DivSubOneSection5}>
                <h3>Best Real Estate Deals</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing eli</p>
            </div>
            <div className={styles.DivBaseScroll}>
                <div className={styles.DivsTapsAcademics}>
                    {TaPs.map((Y) => (
                        <button
                            key={Y}
                            className={`${styles.tabCardsAcademics} ${select === Y ? styles.activeTab : ""}`}
                            onClick={() => setSelect(Y)}>
                            {Y}
                        </button>
                    ))}
                </div>
                <div className={styles.AllCardsDiv2}>
                    {
                        filter.map((imgs) => (
                            <CardSection5 Img1={imgs.Img1} Img2={imgs.Img2} Img3={imgs.Img3} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Section5
