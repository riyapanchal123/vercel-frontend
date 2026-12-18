import "./Footer.css";

function Footer() {
  return (
    <>
        <section className="footer_sec2">
        <div className="footer_container">
            <div className="footer_vibrant">
                <img className="footer_vibrant_logo" src="public\images\icons\vibrant_white_logo.svg" alt="" />
                <div className="footer_vibrant_details">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.  </div>

            </div>

            <div className="footer_details_container">
                <div className="footer_quick_link">
                    <div className="quick_link_header">Quick Links</div>
                     <div className="footer_ulines">
                        <div className="footer_uline1"></div>
                        <div className="footer_uline2"></div>
                    </div>

                        <ul className="quick_link_details">
                            <li>Home</li>
                            <li>About Us</li>
                            <li>Women’s Collection</li>
                            <li>Men’s Collection</li>
                            <li>Kids' Collection</li>
                            <li>Contact Us</li>
                        </ul>
                            
                </div>

                <div className="footer_customer_container">
                    <div className="footer_customer_header">Customer Service</div>
                    <div className="footer_ulines">
                        <div className="footer_uline1"></div>
                        <div className="footer_uline2"></div>
                    </div>

                        <ul className="footer_customer_details">
                            <li>Sign In / Register</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                            <li>Shipping Policy</li>
                            <li>Refund Policy</li>
                        </ul>

                </div>


                <div className="footer_contact_conatiner">
                    <div className="footer_contact_header">Contact US</div>
                    <div className="footer_ulines">
                        <div className="footer_uline1"></div>
                        <div className="footer_uline2"></div>
                    </div>

                    <div className="footer_contact_details">
                        <div className="Contact_data">
                            <img className="contact_logos" src="public/images/icons/footer_location.svg" alt="" />
                            <div className="contact_text">Adress:<br></br>928, Iconic Shyamal, Shyamal Cross Road, Shyamal Ahmedabad - 380015</div>
                            {/* <div className="Contact_address_details"></div> */}
                        </div>


                        {/* contact_mobile */}
                        <div className="Contact_data">
                            <img className="contact_logos" src="public/images/icons/footer_call.svg" alt="" />
                            <div className="contact_text">Mobile:<br></br>+91 97247 813373</div>

                        </div>

                        {/* contact_email */}
                        <div className="Contact_data">
                            <img className="contact_logos" src="public/images/icons/footer_email.svg" alt="" />
                            <div className="contact_text">Email:<br></br>info@mayurwebtech.com</div>

                        </div>
                    </div>
                </div>
            </div>
        </div>

            <div className="footer_line"></div>
            <div className="footer_last_text">Copyright © 2025 mayur web technology pvt.ltd</div>
        </section>
    </>
  );
}
export default Footer;