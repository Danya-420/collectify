import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.png'

const Header = () => {
  return (
    <header className="absolute top-5
      left-14 right-3 p-3 md:p-8 px-8 md:px-12 flex justify-between items-center z-10">
      <Link to="/" className="flex items-center">
        <img src={logo} alt="COLLECTIFY" className="h-8" />
      </Link>
    </header>
  )
}

export default Header