import './footer.css';

const Footer = () => 
    {
    return(
        <div className = "footer">
            <div className = "footersection">
                <div className = "brand">
                    <h1><span className="x">X</span> <span className="watch-see">Watch</span> </h1>
                    <p className="s_p">
                    Founded in India in 1947, X Watch has been creating 
                    extraordinary timepieces for six generations. 
                    A legacy of precision, artistry, and passion.
                    </p>
                </div>

                <div className="collection">
                    <h2 className="title">COLLECTIONS</h2>
                    <div>
                        <p className="s_p">Classic</p>
                        <p className="s_p">Sport</p>
                        <p className="s_p">Diver</p>
                        <p className="s_p">Chronograph</p>
                    </div>
                </div>

                <div className="contact">
                    <h2 className="title">CONTACT US</h2>
                    <div>
                        <p className="s_p">123 Main Street</p>
                        <p className="s_p"> City, State 12345</p>
                        <p className="s_p">Phone: (123) 456-7890</p>
                        <p className="s_p">Email: info@xwatch.com</p>
                </div>
            </div>
</div>
            <hr className="line" />

            <div className="botton">
                <p className="s_p">@2026 X Watch. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer;