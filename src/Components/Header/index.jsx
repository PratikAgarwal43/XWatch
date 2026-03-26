import "./header.css"
import {Link} from "react-router"
const Header = () => {
    return (
        <div className="Header_div">
            <div className="Logo_div">
                <p className="logo_name">X <span className="logo_watch">WATCH</span></p>
            </div>
            <div className="nav_div">
                <Link to = "/" className="nav_item">
                    <p>Home</p>
                </Link>

                <Link to = "/about" className="nav_item">
                    <p>About</p>
                </Link>

                <Link to = "/product" className="nav_item">
                    <p>Product</p>
                </Link>
                
            </div>
        </div>
    )
}

export default Header