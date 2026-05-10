import styles from './Footer.module.css'

function Footer() {
    return (
        <div className={styles.DivBaseFooter}>
            <div className={styles.Div1Footer}>
                <div className={styles.Div1Footer1}>
                    <img src="/assets/imges/NavLogo.png" alt="imgbigFoto" />
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempusfelis vitae sit est quisque.</p>
                </div>
                <div className={styles.Div1Footer2}>
                    <div className={styles.group1Footer}>
                        <h4>Service</h4>
                        <ul>
                            <li>Payment & Tax</li>
                            <li>Features</li>
                            <li>View Booking</li>
                            <li>Support</li>
                        </ul>
                    </div>
                    <div className={styles.group2Footer}>
                        <h4>About</h4>
                        <ul>
                            <li>About us</li>
                            <li>News</li>
                            <li>Pricing</li>
                            <li>New Property</li>
                        </ul>
                    </div>
                    <div className={styles.group3Footer}>
                        <h4>Our Location</h4>
                        <p>2972 Westheimer Rd. Santa Ana, Illinois 85486 </p>
                        <div>
                            <img src="/assets/imges/img1Footer.png" alt="img1Footer" />
                            <img src="/assets/imges/img2Footer.png" alt="img2Footer" />
                            <img src="/assets/imges/img3Footer.png" alt="img3Footer" />
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.LongLineFooter}></div>
            <div className={styles.Div2Footer}>
                <p className={styles.Div2FooterP1}>Copyright 2024 flora. All Rights Reserved</p>
                <div className={styles.Div2FooterDiv}>
                    <p>Terms & Conditions</p>
                    <p>Privacy Policy</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
