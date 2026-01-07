import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { useParams, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Rating from "../components/extraComponent/Rating.jsx";
import ReviewCard from "../components/extraComponent/ReviewCard.jsx";
import toast from "react-hot-toast";
import Layout from "../components/Layout/Layout.jsx";
import { IoIosShareAlt } from "react-icons/io";
import { GrCheckbox } from "react-icons/gr";
import Slider from "react-slick";
import { addToCart } from "../features/cartSlice.jsx";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const [singleProduct, setSingleProduct] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [mainImg, setMainImg] = useState();
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [id, setId] = useState("");
  const params = useParams();
  const navigate = useNavigate();

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => setIsZoomed(false);

  const handleMouseMove = useCallback((e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomPos({ x, y });
  }, []);

  useEffect(() => {
    if (params?.slug) getProduct();
  }, [params?.slug]);

  const getProduct = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/get-product/${params.slug}`
      );
      console.log(data);
      setSingleProduct(data?.product);
      setId(data?.product._id);
      getSimilarProduct(data?.product._id, data?.product.category._id);
    } catch (error) {
      console.log(error);
    }
  };

  const getSimilarProduct = async (pid, cid) => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/related-product/${pid}/${cid}`
      );
      setRelatedProducts(data?.products);
    } catch (error) {
      console.log(error);
    }
  };

  const handleRating = (rate) => setRating(rate);

  const reviewSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put("/api/v1/product/review", {
        rating,
        comment,
        id,
      });
      if (data.success) {
        toast.success("Review submitted successfully");
        setRating(0);
        setComment("");
        getProduct(); // Refresh reviews
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const product = Array.isArray(singleProduct)
    ? singleProduct[0]
    : singleProduct;

  var settings = {
    // dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <Layout>
        {/* Product Details Section */}
        <div className="">
          <div className="nav-mobail">
            <div className="mobail ">
              <div className="realme">
                {product?.productPictures?.map((pic, i) => (
                  <div>
                    <img
                      key={i}
                      src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                        pic.img
                      }`}
                      alt="sub-img"
                      onClick={() => setMainImg(pic.img)}
                    />
                  </div>
                ))}
              </div>
              <div className="nav-phone ">
                <div
                  className="product-image-wrapper"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onMouseMove={handleMouseMove}
                >
                  {/* Main Image */}
                  <div className="product-main-image">
                    <img
                      src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                        mainImg || product?.mainImages?.[0]?.img
                      }`}
                      alt="Main Product"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  {/* Zoom Preview */}
                  {isZoomed && (
                    <div
                      className="zoom-preview"
                      style={{
                        backgroundImage: `url(${
                          import.meta.env.VITE_REACT_APP_MAIN_URL
                        }${mainImg || product?.mainImages?.[0]?.img})`,
                        backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            {/* second ............................................................ */}
            <div className="mobail1 ">
              <div className="home1">
                <div className="home ">
                  {" "}
                  <a>Home</a>
                  <a>Mobiles & Accessories</a>
                  <a>Mobiles</a>
                  <a>REDMI Mobiles..</a>
                  <a>REDMI Note...</a>
                </div>
                <div className="compare">
                  <a>
                    <GrCheckbox />
                    Compare
                  </a>
                  <a>
                    <IoIosShareAlt />
                    Share
                  </a>
                </div>
              </div>
              <h6 className="redmi">
                {" "}
                <p>REDMI Note 14 SE 5G (Crimson Art, 128 GB) (6 GB RAM)</p>
              </h6>
              <div className="tu">
                <div className="too-o"> 4.1</div>{" "}
                <div>
                  <a className="rating">375 Ratings & 8 Reviews</a>
                </div>{" "}
              </div>
              <p className="month">
                <h3>₹2,500/month</h3>
              </p>
              <p>
                6 months No Cost EMI Plan with American Express
                <a href="#" className="Plan">
                  {" "}
                  Details
                </a>
              </p>

              <div className="proten">
                <h5> ₹{product?.price}</h5>{" "}
               
                <p>
                  {" "}
                  ₹19,999{" "}
                  <a href="#" className="Fee">
                    {" "}
                    25% off i
                  </a>
                </p>
                <p>
                  Status:{" "}
                  <b
                    className={
                      product?.stock < 1 ? "text-danger" : "text-success"
                    }
                  >
                    {product?.stock < 1 ? "Out of Stock" : "In Stock"}
                  </b>
                </p>
              </div>
               <p >
                  size{" "}
                  {product?.sizes.map((p) => (
                    <>
                      {" "}
                      <span className="text-success" >{p}</span>{" "}
                    </>
                  ))}{" "}
                </p>
               <p >
                  colors{" "}
                  {product?.colors.map((p) => (
                    <>
                      {" "}
                     <span className="text-success" >{p}</span>{" "}
                    </>
                  ))}{" "}
                </p>  

              <p className="protects">
                + ₹69 Protect Promise Fee{" "}
                <a href="#" className="View">
                  Learn more
                </a>
              </p>
              <p className="protects">Secure delivery by 9 Aug, Saturday</p>
              <p className="protects">
                <h6 className="offers">Available offers</h6>
              </p>
              <div className="proten bank">
                <img src="../public/mobail/short-emage.webp" alt="" />
                <h6>Bank Offer5%</h6>{" "}
                <p className="cashback">
                  {" "}
                  cashback on Flipkart Axis Bank Credit Card upto ₹4,000 per
                  statement quarter{" "}
                  <a href="#" className="View">
                    T&C
                  </a>
                </p>
              </div>
              <div className="proten bank">
                <img src="../public/mobail/short-emage.webp" alt="" />
                <h6> Bank Offer5% </h6>{" "}
                <p className="cashback">
                  cashback on Axis Bank Flipkart Debit Card up to ₹750{" "}
                  <a href="#" className="View">
                    T&C
                  </a>
                </p>
              </div>
              <div className="proten bank">
                <img src="../public/mobail/short-emage.webp" alt="" />
                <h6 className="offer-to"> Bank OfferUp To</h6>
                <p>
                  ₹30 Instant Cashback on BHIM Payments App. Min Order Value
                  ₹199. Offer Valid Once Per User{" "}
                  <a href="#" className="View">
                    T&C
                  </a>
                </p>
              </div>
              <div className="proten bank">
                <h6>No cost EMI ₹2,500/month.</h6>
                <p className="cashback">
                  {" "}
                  Standard EMI also available <a className="Plan">View Plans</a>
                </p>
              </div>
              <div className="action-buttons">
                <button
                  className="buy-btn"
                  onClick={() =>
                    dispatch(addToCart(product)) && navigate("/cart")
                  }
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  className="review-btn"
                  data-bs-toggle="modal"
                  data-bs-target="#reviewModal"
                >
                  Submit Review
                </button>
              </div>

              <a href="#" className="View ">
                View 1 more offer
              </a>
              <div>
                <div className="">
                  {" "}
                  <p>
                    1 Year Warranty on the Handset and 6 Months Warranty on the
                    Inbox Accessories{" "}
                    <a href="" className="View">
                      Know More
                    </a>
                  </p>
                </div>
              </div>
              <div className="Highlights">
                <div className="full-hd">
                  <p>Highlights</p>
                </div>
                <div className="full-hd">
                  <p>6 GB RAM | 128 GB ROM</p>
                  <p>16.94 cm (6.67 inch) Full HD+ Display</p>
                  <p>50MP + 8MP + 2MP | 20MP Front</p>
                  <p>Camera</p>
                  <p>5110 mAh Battery</p>
                  <p>Dimensity 7025 Ultra Processor</p>
                </div>
                <div className="full-hd">
                  <p className="full-hd">Easy Payment</p>
                  <p>Options</p>
                </div>
                <div className="full-hd">
                  <p>No cost EMI starting from ₹2,500/month</p>
                  <p>Cash on Delivery</p>
                  <p>Net banking & Credit/ Debit/ ATM card</p>
                  <a href="#" className="View">
                    View Details
                  </a>
                </div>
              </div>
              <div className=" sellar">
                <div className="nav-sellar">
                  <h6>Seller</h6>
                </div>

                <div>
                  <a href="#" className="View">
                    MYTHANGLORYRetail4.3
                  </a>
                  <p>7 Days Brand Support?</p>
                  <p>GST invoice available</p>
                </div>
              </div>
              <div className="other">
                <a>See other sellers</a>
              </div>
              <div className="Bold">
                <div className="d">
                  <h3>Product Description</h3>
                </div>
                <div className="designed">
                  <div>
                    <img src="../public/mobail/mobail.webp" alt="" />
                  </div>
                  <div className="crimson">
                    <h5>Bold Hue Crimson Red</h5>
                    <p>
                      A colour that doesn’t just catch the eye, it holds it, a
                      striking new shade of the Redmi Note 14 SE 5G, designed to
                      stand out.
                    </p>
                  </div>
                </div>
                <div className="Distinct">
                  <div className="Introduc">
                    <h5 className=" Introducing">3 Distinct Shades</h5>
                    <p>
                      Introducing three stunning new colors that enhance its
                      impressive design. These distinct shades offer killer
                      looks that will significantly appeal to users. These
                      different shades create a colour palette that combines
                      elegance with a modern edge, ensuring there's a perfect
                      colour for every preference.
                    </p>
                  </div>
                  <div>
                    {" "}
                    <img src="../public/mobail/mobail.webp" alt="" />
                  </div>
                </div>
              </div>
              <div className="Product">
                <a href="" className="View">
                  View all features
                </a>
              </div>
              <div className="Bold">
                <div className="d">
                  <h3>Specifications</h3>
                </div>
                <div>
                  <div>
                    <h6 className="Battery">Warranty</h6>
                  </div>
                  <div className="Summary">
                    <p className="domestic">Warranty Summary</p>
                    <p className=" Warranty">
                      1 Year Warranty on the Handset and 6 Months Warranty on
                      the Inbox Accessories
                    </p>
                  </div>
                  <div className="Summary">
                    <p className="domestic">Domestic Warranty</p>
                    <p className=" Warranty">1 Year</p>
                  </div>
                  {/* <div>
                <p>Warranty Summary</p>
                <p>
                  1 Year Warranty on the Handset and 6 Months Warranty on the
                  Inbox Accessories
                </p>
              </div> */}
                </div>
                <div className="Features">
                  <div>
                    <h6 className="Battery">Battery & Power Features</h6>
                  </div>
                  <div className="Summary">
                    <p className="domestic">Battery Capacity</p>
                    <p className=" Warranty">5110 mAh</p>
                  </div>
                  <div className="Summary">
                    <p className="domestic">Battery Type</p>
                    <p className=" Warranty">Lithium-ion Polymer</p>
                  </div>
                  {/* <div>
                <p>Warranty Summary</p>
                <p>
                  1 Year Warranty on the Handset and 6 Months Warranty on the
                  Inbox Accessories
                </p>
              </div> */}
                </div>
              </div>
              <div className="Product">
                <a href="" className="View">
                  more
                </a>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <hr />
          <h4 className="text-center my-4">
            {relatedProducts?.length} Related Products Found
          </h4>
          <div className="d-flex gap-2 justify-content-evenly">
            {relatedProducts?.map((p) => (
              <div className=" mb-4" key={p._id}>
                <div className="card">
                  <img
                    src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                      p?.mainImages?.[0]?.img
                    }`}
                    className="card-img-top"
                    alt="related"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="card-title">{p.name}</h6>
                    <p className="card-text">₹{p.price}</p>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => navigate(`/product/${p.slug}`)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* .................................slider.start................................................. */}

          <div className="sl-n">
            {" "}
            <div className="slider-container">
              <Slider {...settings}>
                <div className="sl-p">
                  <img src="../public/mobail/mobails2.webp" alt="" />
                  <a href="#" className="">
                    beat
                  </a>
                </div>
                <div className="sl-p">
                  <img src="../public/mobail/mobails1.webp" alt="" />
                  <a className="abcd"> kdfjfhkjsdfnkja</a>
                </div>

                <div className="sl-p">
                  <img src="../public/mobail/mobails3.webp" alt="" />
                </div>
                <div className="sl-p">
                  <img src="../public/mobail/mobails4.webp" alt="" />
                </div>
                <div className="sl-p">
                  <img src="../public/mobail/mobails5.webp" alt="" />
                </div>
                <div className="sl-p">
                  <img src="../public/slider/slid1.webp" alt="" />
                </div>
                <div className="sl-p">
                  <img src="../public/slider/slid3.webp" alt="" />
                </div>
                <div className="sl-p">
                  <img src="../public/slider/slid5.webp" alt="" />
                </div>
              </Slider>
            </div>
          </div>

          {/* Review Section */}
          <div className="reviews-section">
            <h3 className="text-center mt-5">Reviews</h3>
            {product?.reviews?.length ? (
              <div className="row mt-3">
                {product.reviews.map((review) => (
                  <div className="col-md-6" key={review._id}>
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted">No Reviews Yet</p>
            )}
          </div>
        </div>

        {/* Review Modal */}
        <div
          className="modal fade"
          id="reviewModal"
          tabIndex="-1"
          aria-labelledby="reviewModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <form onSubmit={reviewSubmitHandler} className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="reviewModalLabel">
                  Submit Your Review
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Rating</label>
                  <Rating
                    totalStars={5}
                    initialRating={rating}
                    onRate={handleRating}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Comment</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default ProductDetails;
