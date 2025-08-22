import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import "./style.css";
import { Link } from "react-router-dom";
import Pagination from "../../../components/extraComponent/Pagination.jsx";
import AdminSidebar from "../../../components/AdminSidebar.jsx";

const Products = () => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [visibilty, setVisibility] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [productPictures, setProductPictures] = useState([]);
  const [mainImages, setMainImages] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [totalPosts, setTotalPosts] = useState();
  const [show, setShow] = useState(false);
  const [productDetailModal, setProductDetailModal] = useState(false);
  const [productDetails, setProductDetails] = useState(null);
  const [category, setCategory] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  const getAllCategory = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) {
        setCategory(data?.category);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong in category");
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  const getAllProducts = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/get-product?page=${pageNo}`
      );
      setAllProducts(data.posts);
      setTotalPosts(data.totalPages);
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong");
    }
  };

  useEffect(() => {
    getAllProducts();
  }, [pageNo]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleProductPictures = (e) => {
    setProductPictures([...productPictures, ...Array.from(e.target.files)]);
  };

  const handleMainImages = (e) => {
    setMainImages([...mainImages, ...Array.from(e.target.files)]);
  };

  const submitProductForm = async () => {
    const form = new FormData();
    form.append("name", name);
    form.append("quantity", quantity);
    form.append("price", price);
    form.append("description", description);
    form.append("category", categoryId);
    form.append("visibility", visibilty);

    for (let pic of productPictures) {
      form.append("productPicture", pic);
    }
    for (let main of mainImages) {
      form.append("mainImage", main);
    }

    const { data } = await axios.post("/api/v1/product/create-product", form);
    setShow(false); 

    if (data?.success) {
      toast.success("Product Created Successfully");
      getAllProducts();
    } else {
      toast.error(data?.message);
    }
  };

  const handleDelete = async (pId) => {
    try {
      const { data } = await axios.delete(
        `/api/v1/product/delete-product/${pId}`
      );
      if (data?.success) {
        toast.success("Product Deleted successfully");
        getAllProducts();
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong in delete category");
    }
  };

  const createCategoryList = (categories, options = []) => {
    for (let category of categories) {
      options.push({ value: category._id, name: category.name });
      if (category.children.length > 0) {
        createCategoryList(category.children, options);
      }
    }
    return options;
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
                  <label className="form-label">Price</label>
                  <input
                    type="text"
                    className="form-control"
                    value={price}
                    placeholder="Price"
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    className="form-control"
                    value={description}
                    placeholder="Description"
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                  >
                    <option>select category</option>
                    {createCategoryList(category).map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label">Visibility</label>
                  <select
                    className="form-select"
                    value={visibilty}
                    onChange={(e) => setVisibility(e.target.value)}
                  >
                    <option>wear</option>
                    <option>unstiched</option>
                    <option>bear</option>
                    <option>men</option>
                    <option>women</option>
                    <option>kid</option>
                    <option>accessories</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label className="form-label">Product Pictures</label>
                  <input
                    type="file"
                    multiple
                    className="form-control"
                    onChange={handleProductPictures}
                  />
                  {productPictures.map((pic, index) => (
                    <div key={index}>{pic.name}</div>
                  ))}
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
                <button
                  className="btn btn-secondary"
                  onClick={handleClose}
                >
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

  const showProductDetailsModal = (product) => {
    setProductDetails(product);
    setProductDetailModal(true);
  };

  const handleCloseProductDetailsModal = () => {
    setProductDetailModal(false);
  };

  const renderProductDetailsModal = () => {
    if (!productDetails) return null;

    return (
      productDetailModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Product Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCloseProductDetailsModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <label className="fw-bold">Name</label>
                    <p>{productDetails.name}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="fw-bold">Price</label>
                    <p>{productDetails.price}</p>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <label className="fw-bold">Category</label>
                    <p>{productDetails?.category?.name}</p>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <label className="fw-bold">Description</label>
                    <p>{productDetails.description}</p>
                  </div>
                </div>
                <div className="row">
                  <div className="col">
                    <label className="fw-bold">Product Pictures</label>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      {productDetails.productPictures.map((picture, i) => (
                        <img
                          key={i}
                          src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                            picture.img
                          }`}
                          alt="product"
                          style={{ height: "100px", width: "100px" }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    );
  };

  const renderProducts = () => {
    return (
      <table className="table table-sm" style={{ fontSize: 12 }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {allProducts.map((product, id) => (
            <tr key={product._id}>
              <td>{id + 1}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.quantity}</td>
              <td>{product?.category?.name}</td>
              <td>
                <button
                  onClick={() => showProductDetailsModal(product)}
                  className="p-1 btn btn-primary"
                >
                  Info
                </button>
                <button className="p-1 btn btn-warning m-1">
                  <Link
                    to={`/dashboard/admin/update-product/${product.slug}`}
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
    <div className="d-flex">
      <AdminSidebar />
      <div className="container">
        <div className="row">
          <div className="col-md-12 d-flex justify-content-between">
            <h3>Products</h3>
            <button onClick={handleShow} className="btn btn-primary">
              Add
            </button>
          </div>
        </div>
        <div className="row">
          <div className="col">{renderProducts()}</div>
        </div>
        {renderAddProductModal()}
        {renderProductDetailsModal()}
        <Pagination
          pageNo={pageNo}
          setPageNo={setPageNo}
          totalPosts={totalPosts}
        />
      </div>
    </div>
  );
};

export default Products;
