
import './description.css'
import Footer from '../footer/footer'
const Description =() => {
  return (
    <div className="main-container">           
      <div id="about" className="container text-center py-5">
        <h2 className="About fw-bold mb-4">About <span className='X'>X</span> Watch</h2>
        <p className="description-text">
          <span className='X'>X</span> Watch is designed for people who value precision,
          style, and performance. Our watches combine modern
          technology with elegant design to give you the
          perfect companion for every moment of your day.
        </p>
      </div>

      <hr className='horizontal-rule'/>

      <section id="products" className="container py-5">
        <h2 className="P_product text-center fw-bold mb-5">Our Products</h2>
        <div className="row">

        <div className="col-12 col-md-4">
            <div className="product-card text-center p-4">
              <h4><span className='X'>X</span> Watch Pro</h4>
              <p>Advanced smart features with premium design.</p>
              <button className="btn btn-danger">
                View Details
              </button>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="product-card text-center p-4">
              <h4><span className='X'>X</span> Watch Sport</h4>
              <p>Built for fitness tracking and active lifestyle.</p>
              <button className="btn btn-danger">
                View Details
              </button>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="product-card text-center p-4">
              <h4><span className='X'>X</span> Watch Classic</h4>
              <p>Elegant design for timeless style.</p>
              <button className="btn btn-danger">
                View Details
              </button>
            </div>
          </div>

        </div>
      </section>

    <hr className='horizontal-rule'/>

     
      <section id="works" className="container text-center py-5">
        <h2 className="p_work fw-bold mb-4">Our Works</h2>

        <div className="row">

          <div className="col-12 col-md-4">
            <div className="work-box p-4">
              <h4>Innovation</h4>
              <p>Cutting-edge technology integrated into every watch.</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="work-box p-4">
              <h4>Design</h4>
              <p>Minimal and elegant design for modern users.</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="work-box p-4">
              <h4>Performance</h4>
              <p>Reliable performance for everyday life.</p>
            </div>
          </div>

        </div>
      </section>

     <hr className='horizontal-rule'/>

     <Footer/>
    </div>
    
  )
}

export default Description