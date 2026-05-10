import CardSection4 from '../CardSection4/CardSection4'
import styles from './Section4.module.css'

function Section4() {
    const CardData2 = [
        {
            imge: "/assets/imges/im1Section4.png",
            id: 1
        },
        {
            imge: "/assets/imges/im2Section4.png",
            id: 2
        },
        {
            imge: "/assets/imges/im3Section4.png",
            id: 3
        },
        {
            imge: "/assets/imges/im4Section4.png",
            id: 4
        },
        {
            imge: "/assets/imges/im5Section4.png",
            id: 5
        },
        {
            imge: "/assets/imges/im6Section4.png",
            id: 6
        }
    ]
    return (
        <div className={styles.DivBaseSection4}>
            <div className={styles.DivSub1Section4}>
                <h3>Most Trending</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing eli</p>
            </div>
            <div className={styles.DivSubSection4}>
                {
                    CardData2?.map((Card) => (
                        <CardSection4
                            imge={Card.imge}
                            id={Card.id}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default Section4
