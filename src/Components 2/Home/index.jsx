import "./home.css"
import { Link } from "react-router"
import Footer from "../footer/footer"

const Home = () => {
    return (
        <div>
        <div className="Home_div">
                <div className="main_home_div">
                    <h1 className="h1">OUR WATCHES</h1>
                    <h2 className="h2">ARE <span className="exceptionally">EXCEPTIONALLY</span> GOOD</h2>
                </div>

                <div className="btn_div">
                    <Link to = "/product">
                        <button className="btn_buy_now">BUY NOW</button>
                    </Link>
                    
                </div> 
        </div>
        
        <Footer/>
        </div>

        
        
    )
}

export default Home