import "./ShopByCategory.css";

function ShopByCategory() {
  return (
    <>
    <section className="categories">
    <div className="shop_cat_header">
      <div className="Shop_category_sec">SHOP BY CATEGORY
        <div className="shop_ulines">
          <div className="shop_uline1"></div>
          <div className="shop_uline2"></div>
        </div>
       </div>

      <div className="arrow_btn">
        <div className="left_arrow_btn">
          <img className="left_arrow" src="images/icons/left_arrow.svg" alt="" />
        </div>
        <div className="right_arrow_btn">
          <img className="right_arrow" src="images/icons/right_arrow.svg" alt="" />
        </div>
        </div>
     
      </div>

      <div className="category_images">
        <div className="image_sec">
        <img className="cat_img" src="/images/cat_img1.svg" alt="" />
        <div className="img_text">Suits</div>
        </div>
        <div className="image_sec">
        <img className="cat_img" src="/images/cat_img_2.svg" alt="" />
        <div className="img_text">Kurtas</div>
        </div>
        <div className="image_sec">
        <img className="cat_img" src="/images/cat_img_3.svg" alt="" />
        <div className="img_text">Sarees</div>
        </div>
        <div className="image_sec2">
        <img className="cat_img2" src="/images/cat_img_4.svg" alt="" />
        {/* <div className="img_text">Dresses</div> */}
        </div>
      </div>
    </section>

    </>
  );
}
export default ShopByCategory;