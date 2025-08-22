import React, { useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { PiToolboxLight } from "react-icons/pi";
import { CiLogin } from "react-icons/ci";
import { useAuth } from "../context/Auth";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { getCartTotal } from "../features/cartSlice";
import SearchInput from "./Form/SearchInput";

// import "../public/style.css";

const Navbar = () => {
  const [auth, setAuth] = useAuth();


   const { cart, totalQuantity } = useSelector((state) => state.allCart);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart]);

  const navigate = useNavigate();


   const handleLogout = () => {
    setAuth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
    navigate("/")
    
  };



  return (
    <>
      <div className="navaba">
        <div className="nav- logo">
          <div className="nav-logo">
          <a href="/"><img src="../../public/ram.svg" alt="" /></a>  
          </div>
        </div>
        <div className="nav-searc">
          {/* <input
            placeholder="Search for Products and Brand and More "
            className="search"
          /> */}
          <SearchInput />
          {/* <FaSearch /> */}
        </div>

        <div>
          {!auth?.user ? (
            <a href="/login" className="lo-in text-dark">
              <CiLogin />
              Login
            </a>
          ) : (
            <>
              <NavLink
                className=" dropdown-toggle icon text-dark lo-in"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                style={{ border: "none" }}
              >
                {auth?.user?.name}
              </NavLink>
              <ul className="dropdown-menu">
                <li>
                  <NavLink
                    to={`/dashboard/${
                      auth?.user?.role === 1
                        ? "admin"
                        : auth?.user?.role === 2
                        ? "super-admin"
                        : "user"
                    }`}
                    className="dropdown-item"
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li>
                  <NavLink
                     onClick={handleLogout}

                    className="dropdown-item"
                  >
                    Logout
                  </NavLink>
                </li>
              </ul>
            </>
          )}

          <a href="/cart" className="nav-line">
            <FaShoppingCart className="" /> ({totalQuantity})
            cart
          </a>

          <a href="#" className="nav-line class">
            <PiToolboxLight className="" />. Become a sealler
          </a>
          <a>
            <HiOutlineDotsVertical />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
