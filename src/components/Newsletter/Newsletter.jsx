
import "./Newsletter.css";

function Newsletter() {
  return (
    <>
        <section className="footer_sec1">
            <div className="news_container">
                <div className="mail_content">
                    <img className="mail_logo" src="public/images/icons/mail_logo.svg" alt="" />
                    <div className="mail_details">
                        <div className="mail_details_header">Stay Stylish With Fashion Updates</div>
                        <div className="mail_details_text">Subscribe for new arrivals, seasonal styling tips & exclusive
                            fashion deals!</div>
                    </div>
                </div>
                {/* subscribe btn */}

                <div className="new_letter_container">
                    <form class="subscribe_form">

                        <button className="input_tag" >Your email address </button>
                        <button className="Subscribe_btn" type="submit">Subscribe</button>

                    </form>

                    <div className="footer_logos_container">
                        <div className="footer_logo_fb_container">
                            <img className="footer_logos" src="public/images/icons/footer_Social_Media.svg" alt="" />
                        </div>
                        <img className="footer_logos" src="public/images/icons/footer_twitter.svg" alt="" />
                        <img className="footer_logos" src="public/images/icons/footer_pinterest.svg" alt="" />
                        <img className="footer_logos" src="public/images/icons/footer_instagram.svg" alt="" />
                    </div>
                </div>

            </div>
        </section>
    </>

  );
}

export default Newsletter;