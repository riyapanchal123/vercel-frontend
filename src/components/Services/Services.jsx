import "./Services.css";

function Services() {
  return (
    <>
        <div className="Services_sec">
            <div className="service_container">
                <div className="service_card">
                    <div className="service_card_contents">
                        <img className="service_logo" src="public/images/icons/service_logo1.svg" alt="" />
                        <div className="Service_header">Fast Delivery</div>
                        <div className="service_text">We provide fast delivery to our customers</div>
                    </div>
                </div>

                <div className="service_card">
                    <div className="service_card_contents">
                        <img className="service_logo" src="public/images/icons/service_logo2.svg" alt="" />
                        <div className="Service_header">Easy Return</div>
                        <div className="service_text">We provide easy return policy. </div>
                    </div>
                </div>

                <div className="service_card">
                    <div className="service_card_contents">
                        <img className="service_logo" src="public/images/icons/service_logo3.svg" alt="" />
                        <div className="Service_header">Online Support</div>
                        <div className="service_text">We give 24/7 online support</div>
                        </div>
                </div>

                <div className="service_card">
                    <div className="service_card_contents">
                        <img className="service_logo" src="public/images/icons/service_logo4.svg" alt="" />
                        <div className="Service_header">Best Offers</div>
                        <div className="service_text">We give best offers to our customers</div>
                        </div>
                </div>
            </div>
        </div>
    </>
  );
}
export default Services;