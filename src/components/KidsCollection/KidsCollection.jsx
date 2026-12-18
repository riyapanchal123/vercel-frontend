import "./KidsCollection.css";

function KidsCollection() {
  return (
    <>
        <section className="kids_sec">
            <div className="kids_container">
                <div className="kid_content">
                    <div className="kids_header_text">Kids' Collection
                        <div className="kids_ulines">
                            <div className="kids_uline1"></div>
                            <div className="kids_uline2"></div>
                        </div>
                    </div>
                    <div className="kids_text">Traditional Charm, Playful Style</div>
                    <button className="kids_btn"> Explore Now  →</button>
                </div>

                <div className="kids_images">
                    <div className="kids_imaage_sec">
                        <img className="kids_img" src="/images/kids_img1.svg" alt="" />
                        <div className="kids_img_text">Ethnic Sets</div>
                    </div>
                </div>

                <div className="kids_images">
                    <div className="kids_imaage_sec">
                        <img className="kids_img" src="/images/kids_img2.svg" alt="" />
                        <div className="kids_img_text">Frocks</div>
                    </div>
                </div>

                <div className="kids_images">
                    <div className="kids_imaage_sec">
                        <img className="kids_img" src="/images/kids_img3.svg" alt="" />
                        <div className="kids_img_text">Kurta Sets</div>
                    </div>
                </div>

                <div className="kids_images">
                    <div className="kids_imaage_sec">
                        <img className="kids_img2" src="/images/kids_img4.svg" alt="" />
                        <div className="kids_img_text2">C</div>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
}
export default KidsCollection;