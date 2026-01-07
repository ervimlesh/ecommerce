import React, { useEffect, useState } from "react";
import AdminSidebar from "../../../components/AdminSidebar";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Pagination from "../../../components/extraComponent/Pagination";

const CreateBanner = () => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [mainImages, setMainImages] = useState([]);
  const [banner, setBanner] = useState([]);
  const [totalPosts, setTotalPosts] = useState();
  const [pageNo, setPageNo] = useState(1);
  const [productDetails, setProductDetails] = useState(null);
  const [productDetailModal, setProductDetailModal] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const handleMainImages = (e) => {
    setMainImages([...mainImages, ...Array.from(e.target.files)]);
  };
  const submitProductForm = async () => {
    const form = new FormData();
    form.append("name", name);

    for (let main of mainImages) {
      form.append("mainImage", main);
    }

    const { data } = await axios.post("/api/v1/banner/create-banner", form);
    setShow(false);
    console.log("datawace", data);
    if (data?.success) {
      toast.success("Product Created Successfully");
      getAllBanner();
    } else {
      toast.error(data?.message);
    }
  };
  const getAllBanner = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/banner/get-banner?page=${pageNo}`
      );
      console.log("it is working", data);
      setBanner(data.posts);
      setTotalPosts(data.totalPages);
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong");
    }
  };

  useEffect(() => {
    getAllBanner();
  }, [pageNo]);
  const handleDelete = async (pId) => {
    try {
      const { data } = await axios.delete(
        `/api/v1/banner/delete-banner/${pId}`
      );
      if (data?.success) {
        toast.success("Product Deleted successfully");
        getAllBanner();
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong in delete category");
    }
  };

  const renderAddProductModal = () => {
    return (
      show && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Product</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-2">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    placeholder="Product Name"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Main Images</label>
                  <input
                    type="file"
                    multiple
                    className="form-control"
                    onChange={handleMainImages}
                  />
                  {mainImages.map((img, index) => (
                    <div key={index}>{img.name}</div>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleClose}>
                  Close
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ backgroundColor: "#333" }}
                  onClick={submitProductForm}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    );
  };

  const renderBanner = () => {
    return (
      <table className="table table-sm" style={{ fontSize: 12 }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Image </th>
          </tr>
        </thead>
        <tbody>
          {banner.map((product, id) => (
            <tr key={product._id}>
              <td>{id + 1}</td>
              <td>{product.name}</td>
              <td>
                {" "}
                {product.mainImages.map((picture, i) => (
                  <img
                    key={i}
                    src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                      picture.img
                    }`}
                    alt="product"
                    style={{ height: "100px", width: "100px" }}
                  />
                ))}
              </td>

              <td>
                <button className="p-1 btn btn-warning m-1">
                  <Link
                    to={`/dashboard/admin/update-banner/${product?._id}`}
                    className="text-white"
                  >
                    Edit
                  </Link>
                </button>
                <button
                  className="p-1 btn btn-danger"
                  onClick={() => handleDelete(product._id)}
                >
                  Del
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div>
      <div className="d-flex">
        <AdminSidebar />
        <div className="container">
          <div className="row">
            <div className="col-md-12 d-flex justify-content-between">
              <h3>Banner</h3>
              <button onClick={handleShow} className="btn btn-primary">
                Add Banner
              </button>
            </div>
          </div>
          <div className="row">
            <div className="col">{renderBanner()}</div>
          </div>
          {renderAddProductModal()}
          {/* {renderProductDetailsModal()} */}
          {/* <Pagination
          pageNo={pageNo}
          setPageNo={setPageNo} 
          totalPosts={totalPosts}
        /> */}
          <Pagination
            pageNo={pageNo}
            setPageNo={setPageNo}
            totalPosts={totalPosts}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateBanner;
