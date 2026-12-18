import "./Menswear.css";

function Menswear() {
  return (
    <>
        <section className="menswear_section">
            <div className="men_collection_header">MENSWEAR
                <div className="men_ulines">
                    <div className="men_uline1"></div>
                    <div className="men_uline2"></div>
                </div>
            </div>

            <div className="mens_images">
                <div className="men_image_sec">
                    <img className="men_img" src="/images/menwear_img1.svg" alt="" />
                    <div className="men_img_content">
                        <div className="men_img_text">Timeless Menswear Styles</div>
                        <button className="men_img_btn">Shop Deals</button>
                    </div>
                </div>     

                <div className="men_image_sec">
                    <img className="men_img" src="/images/menwear_img2.svg" alt="" />
                    <div className="men_img_content">
                        <div className="men_img_text">Festive Fits at Great Prices</div>
                        <button className="men_img_btn">Shop Deals</button>
                    </div>
                </div>            
            </div>
        </section>
    </>

  );
}

export default Menswear;