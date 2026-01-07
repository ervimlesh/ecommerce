import React, { useState, useEffect } from "react";
import AdminSidebar from "../../../components/AdminSidebar";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const UpdateBanner = () => {
  const [name, setName] = useState("");
  const [productPictures, setProductPictures] = useState([]);
  const [mainImages, setMainImages] = useState([]); // <-- नया state
  const [id, setId] = useState("");

  const handleProductPictures = (e) => {
    setProductPictures([...productPictures, e.target.files[0]]);
  };

  const params = useParams();

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const productData = new FormData();
      productData.append("name", name);

      for (let pic of productPictures) {
        productData.append("productPicture", pic);
      }
      const { data } = axios.put(
        `/api/v1/banner/update-banner/${id}`,
        productData
      );
      if (data?.success) {
        toast.error(data?.message);
      } else {
        toast.success("Product Updated Successfully");
        // navigate("/dashboard/admin/products");
      }
      // update API call यहाँ डाल सकते हो
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  };

  const getSingleBanner = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/banner/get-banner/${params.id}`
      );
      console.log("hle", data);
      setId(data.banner._id);
      setName(data.banner.name);
      setMainImages(data.banner.mainImages); // <-- backend से आने वाली images set कर दीं
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleBanner();
    //eslint-disable-next-line
  }, []);

  return (
    <>
      <div className="d-flex">
        <div>
          <AdminSidebar />
        </div>

        <div className="container-fluid m-3 p-3">
          <div className="row">
            <div className="col-md-3"></div>
            <div className="col-md-9">
              <h3>Update Banner</h3>

              <div className="m-1 w-75">
                <div className="mb-3">
                  <label>Name</label>
                  <input
                    type="text"
                    value={name}
                    placeholder="write a name"
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  {/* Product pictures preview */}
                  {productPictures.length > 0 &&
                    productPictures.map((pic, index) => (
                      <div key={index}>{pic.name}</div>
                    ))}

                  <input
                    type="file"
                    multiple
                    name="productPicture"
                    className="form-control"
                    onChange={handleProductPictures}
                  />
                </div>

                <div>
                  {" "}
                  {mainImages.map((picture, i) => (
                    <img
                      key={i}
                      src={`${import.meta.env.VITE_REACT_APP_MAIN_URL}${
                        picture.img
                      }`}
                      alt="product"
                      style={{ height: "100px", width: "100px" }}
                    />
                  ))}{" "}
                </div>

                <div className="mb-3">
                  <button className="btn btn-primary" onClick={handleUpdate}>
                    UPDATE BANNER
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateBanner;
