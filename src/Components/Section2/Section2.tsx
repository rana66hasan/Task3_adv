import { useState } from 'react'
import CardSection2 from '../CardSection2/CardSection2'
import styles from './Section2.module.css'

function Section2() {
    const cardData = [
        {
            imge: "/assets/imges/img1Section2.svg",
            imge1: "/assets/imges/img1Section2 (1).svg",
            textH: "Search Apartment",
            textP: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
            id: 1
        },
        {
            imge: "/assets/imges/img2Section2 (1).svg",
            imge1: "/assets/imges/img2Section2.svg",
            textH: "Select Apartment",
            textP: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
            id: 2
        },
        {
            imge: "/assets/imges/img3Section2.svg",
            imge1: "/assets/imges/img3Section2 (1).svg",
            textH: "Confirm Apartment",
            textP: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.",
            id: 3
        }
    ]
    const [ClickCard, setClickCard] = useState<number | null>(null)
    return (
        <div className={styles.DivBaseSection2}>
            <div>
                <h3 className={styles.H3}>How it Works</h3>
                <p className={styles.PBase}>Lorem ipsum dolor sit amet, consectetur adipiscing eli</p>
            </div>
            <div className={styles.DivFatherCards}>
                {
                    cardData?.map((card) => (
                        <CardSection2
                            key={card.id}
                            imge={ClickCard === card.id ? card.imge1 : card.imge}
                            textH={card.textH}
                            textP={card.textP}
                            isClick={ClickCard === card.id}
                            onClick={() => { setClickCard(card.id) }}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default Section2
