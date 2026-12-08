import styles from  "./styles/styles.module.css"
import icon from "../../../../public/cs.png"
import { useState } from "react"
import { CardOpenComponent } from "./components/card/index";
type Props = {
    imgUrl: string;
    title: string;
    desc: string;
    itens: string[];
    check: string[];
    demoUrl: string[];
    codeurl: string[];
    cs: string[];
}

export function Card({imgUrl, title, desc, itens, check, demoUrl, codeurl, cs} : Props) {

    const [card, setOpencard] = useState(false)
    
    const OpenCard = () => {
        setOpencard((previousState) => !previousState)
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <img src={imgUrl} alt="imgcard" className={styles.imgCard} />
                <div className={styles.cardMain}>
                    <h1 className={styles.cardTitle}>
                        {title}
                    </h1>
                    <h2 className={styles.cardDesc}>
                        {desc}
                    </h2>
                    <ul className={styles.itensTech}>
                        {itens.map((text, index)=>{
                            return <li key={`${text}-${index}`}>{text}</li>
                        })}
                    </ul>
                    <ul className={styles.checkTech}>
                        {check.map((text, index)=>{
                            return <li key={`${text}-${index}`}>{text}</li>
                        })}
                    </ul>
                    <div className={styles.btnDisplay}>
                        <a className={styles.ld} href={demoUrl[0]} target="_blank">{demoUrl[1]}</a>
                        <a className={styles.vc} href={codeurl[0]} target="_blank">{codeurl[1]}</a>
                        <button className={styles.cs} onClick={OpenCard}><img className={styles.btnimg} src={icon} alt="cs" />{cs[1]}</button>
                    </div>
                </div>
            </div>

            {card && <CardOpenComponent onFechar={() => setOpencard(false)} />}
        </div>
    )
}
