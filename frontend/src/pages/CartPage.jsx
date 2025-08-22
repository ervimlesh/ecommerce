import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeItem,
  decreaseItemQuantity,
  increaseItemQuantity,
  getCartTotal,
} from "../features/cartSlice";
import { GoPlus } from "react-icons/go";
import { HiMinusSmall } from "react-icons/hi2";
import { FaRegTrashAlt } from "react-icons/fa";
import Layout from "../components/Layout/Layout";

const CartPage = () => {
  const { cart, totalQuantity, totalPrice } = useSelector(
    (state) => state.allCart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart]);

  return (
    <Layout>
      <div className="venam"> 
        <div className="ven">  <div className="container mt-4">
        {/* <h4 className="text-center fw-bold">Billing Details</h4> */}

        {/* Progress bar */}
        {/* <div className="mt-3">
          <ul className="list-inline d-flex justify-content-center">
            <li className="list-inline-item fw-bold text-primary">Address</li>
            <li className="list-inline-item mx-2">|</li>
            <li className="list-inline-item">Address & Shipping</li>
          </ul>
        </div> */}

        {/* Cart Summary */}
        <div className="row mt-4">
          <div className="col-lg-8">
            <div className="dilivery">
              <div className="save">from Save Address</div>
              <div  className="enter ">
                <a href="#">Enter Dilevery </a>{" "}
              </div>
            </div>
            {/* <h5 className="mb-3">Cart - {cart.length} items</h5> */}
            {cart.length === 0 ? (
              <div className="alert alert-info">Your cart is empty.</div>
            ) : (
              cart.map((item, idx) => (
                <div className="card mb-3 shadow-sm" key={item._id}>
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3 text-center p-2">
                      {item?.mainImages?.[0] && (
                        <img
                          src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                            item.mainImages[0].img
                          }`}
                          className="img-fluid rounded"
                          alt={item.name}
                          style={{ maxHeight: "100px" }}
                        />
                      )}
                    </div>
                    <div className="col-md-6">
                      <div className="card-body">
                        <h6 className="card-title fw-bold">{item.name}</h6>
                        <p className="mb-1">₹ {item.price}</p>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={
                              item.quantity <= 1
                                ? null
                                : () => dispatch(decreaseItemQuantity(item._id))
                            }
                          >
                            <HiMinusSmall />
                          </button>
                          <input
                            value={item.quantity}
                            readOnly
                            className="form-control form-control-sm text-center"
                            style={{ width: "60px" }}
                          />
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() =>
                              dispatch(increaseItemQuantity(item._id))
                            }
                          >
                            <GoPlus />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3 text-end pe-3">
                      <button
                        className="btn btn-outline-danger btn-sm mt-2"
                        onClick={() => dispatch(removeItem(item._id))}
                      >
                        <FaRegTrashAlt /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Billing Section */}
          <div className="col-lg-4">
            <div className="card p-3 shadow-sm">
              <h5 className="fw-bold">Bill Details</h5>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Total Quantity</span>
                <span>{totalQuantity}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Total Payable</span>
                <span>₹ {totalPrice}</span>
              </div>
              <hr />
              <div className="alert alert-warning py-2 px-3 small">
                <strong>GLASS BADLO, VIBE BADLO</strong>
                <br />
                Get HUSTLR for ₹1200. Use coupon: <strong>TRYUS</strong>
              </div>
              <div className="alert alert-light border py-2 px-3 small">
                <strong>Apply Coupon</strong>
                <br />
                Check available offers
              </div>
              <NavLink to="/shipping" className="btn btn-primary mt-3 w-100">
                Proceed To Checkout
              </NavLink>
            </div>
          </div>
        </div>
      </div></div> 
      
      </div>
    
    </Layout>
  );
};

export default CartPage;
