import styles from './CardSection2.module.css'
interface TypeCard{
    imge : string ;
    textH:string;
    textP :string;
    isClick : boolean;
    onClick:()=>void
}
function CardSection2({imge , textH , textP , isClick , onClick}: TypeCard) {
    return (
        <div className={`${styles.DivBaesCards} || ${isClick ? styles.styleColor : ""}`} onClick={onClick}>
            <img src={imge} />
            <h3>{textH}</h3>
            <p>{textP}</p>
        </div>
    )
}

export default CardSection2
