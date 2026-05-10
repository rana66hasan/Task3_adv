import NavBar from '../NavBar/NavBar'
import SectionHeader from '../SectionHeader/SectionHeader'
import styles from './Header.module.css'

function Header() {
  return (
    <div className={styles.HeaderDivBase}>
      <NavBar/>
      <SectionHeader/>
    </div>
  )
}

export default Header
