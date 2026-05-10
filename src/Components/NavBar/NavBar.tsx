import { useState } from 'react'
import styles from './NavBar.module.css'

function NavBar() {
    const [Open, setOpen] = useState(false)
    return (
        <div className={Open ? styles.FathernavBarWhite : styles.FathernavBar}>
            <div className={styles.DivBaseNav}>
                <img src="/assets/imges/NavLogo.png" alt='NavLogo' />
                <div>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Service</li>
                        <li>New Property</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <button className={styles.ButtonBase}>Login</button>
            </div>
            <div className={styles.DivBase2Hidden}>
                <div className={styles.DivSubHidden}>
                    <img src="/assets/imges/NavLogo.png" alt='NavLogo' className={styles.ImgNav}/>
                    <button onClick={() => setOpen(!Open)} className={Open ? styles.ImgHidden : ""}><img src="/assets/imges/GroupNav.png" alt='imgNav' /></button>
                    <button onClick={() => setOpen(!Open)} className={Open ? "":styles.ImgHidden2  }><img src="/assets/imges/close1.png" alt='imgNav' /></button>
                </div>
                <div className={Open ? styles.sideBar2 : styles.sideBar}>
                    <ul>
                        <li className={styles.ColorHome}>Home</li>
                        <li>About</li>
                        <li>Service</li>
                        <li>New Property</li>
                        <li>Contact</li>
                    </ul>
                    <button className={styles.ButtonSub}>Login</button>
                </div>

            </div>
        </div>


    )
}

export default NavBar

// import styles from './NavBar.module.css'
// import TopHeader from "../../components/TopHeader/TopHeader"
// import { useState } from 'react'
// import { NavLink } from 'react-router-dom'
// function NavBar() {
//     const [Open, setOpen] = useState(false)
//     return (
//         <div className={styles.navBarBase}>
//             <TopHeader />
//             <div className={styles.DivBaseNav}>
//                 <div className={styles.Div1Nav}>
//                     <img src="/assets/imges/imgNavBar.png" alt="imgNavBar" />
//                     <img src="/assets/imges/textButtonNav.png" alt="textButtonNav" />
//                 </div>
//                 <ul>
//                     <li><NavLink to='/' className={({ isActive }) => isActive ? styles.active : "" }>Home</NavLink></li>
//                     <li><NavLink to='/about'className={({ isActive }) => isActive ? styles.active : "" }>About Us</NavLink></li>
//                     <li><NavLink to='/academics' className={({ isActive }) => isActive ? styles.active : "" }>Academics</NavLink></li>
//                     <li><NavLink to='/admissions' className={({ isActive }) => isActive ? styles.active : "" }>Admissions</NavLink></li>
//                     <li ><NavLink to='/student' className={({ isActive }) => isActive ? styles.active : "" }>Student Life</NavLink></li>
//                     <li className={styles.endButtonNav} ><NavLink to='/contact' className={({ isActive }) => isActive ? styles.active : "" }>Contact</NavLink></li>
//                 </ul>
//             </div>

//             <div className={styles.DivBaseNavHidden}>
//                 <div className={styles.Div1Nav}>
//                     <img src="/assets/imges/imgNavBar.png" alt="imgNavBar" />
//                     <img src="/assets/imges/textButtonNav.png" alt="textButtonNav" />
//                 </div>
//                 <button onClick={() => setOpen(!Open)}><img src="/assets/imges/logo.png" alt="logo" /></button>
//                 <div className={Open ? styles.sideBar2 : styles.sideBar}>
//                     <ul className={styles.ULSideBar} onClick={() => setOpen(!Open)}>
//                         <li><NavLink to='/' >Home</NavLink></li>
//                         <li><NavLink to='/about'>About Us</NavLink></li>
//                         <li><NavLink to='/academics'>Academics</NavLink></li>
//                         <li><NavLink to='/admissions'>Admissions</NavLink></li>
//                         <li><NavLink to='/student'>Student Life</NavLink></li>
//                         <li className={styles.endButtonNav}><NavLink to='/contact'>Contact</NavLink></li>
//                     </ul>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default NavBar
