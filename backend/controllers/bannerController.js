import bannerModal from "../model/bannerModal.js";

export const createBannerController = async (req, res) => {
  try {
    const { name } = req.body;
    console.log("hlw", req.body);
    let productPictures = [];
    const { mainImage } = req.files;

    let mainImages = [];

    if (mainImage && mainImage.length > 0) {
      mainImages = mainImage.map((file) => {
        return { img: file.filename };
      });
    }

    const banner = new bannerModal({
      name: name,

      mainImages,
    });

    await banner.save();

    res.status(200).send({
      success: true,
      banner,
      files: req.files,
      message: "banner Created SuccessFully ",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in creating product",
      error,
    });
  }
};
export const getBannerController = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = 2;
    const totalPosts = await bannerModal.countDocuments();
    console.log("totalPost", totalPosts);
    console.log("hello");

    const totalPages = Math.ceil(totalPosts / perPage);
    console.log("totalPage", totalPages);

    if (page > totalPages) {
      return res.status(404).json({ message: "page not found" });
    }
    const posts = await bannerModal
      .find()
      .skip((page - 1) * perPage)
      .limit(perPage)
      .exec();

    // console.log(products);

    // const products = await productModel
    //   .find({})
    //   .populate("category")
    //   .limit(12)
    //   .sort({ createdAt: -1 });

    res.status(200).send({
      posts,
      totalPages,
      page,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting products",
      error,
    });
  }
};
export const deleteBannerController = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    await bannerModal.findByIdAndDelete(id);
    res.status(200).send({
      success: true,
      message: "banner Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while deleting Porduct",
      error,
    });
  }
};
export const getSingleBannerController = async (req, res) => {
  try {
    const banner = await bannerModal.findOne({
      _id: req.params.id,
    });

    res.status(200).send({
      success: true,
      banner,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Eror while getitng single product",
      error,
    });
  }
};
export const updateBannerController = async (req, res) => {
  try {
    const { name } = req.body;
    let productPictures = [];

    if (req.files.length > 0) {
      productPictures = req.files.map((file) => {
        return { img: file.filename };
      });
    }
console.log(  req.params.id)
    const products = await bannerModal.findByIdAndUpdate(
      req.params.id,

      {
        name: name,

        productPictures,
      },
      { new: true }
    );
console.log("hlw",products)
    await products.save();
    
    res.status(201).send({
      success: true,
      message: "Product Updated Successfully",
      products,
    });
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in Updte product",
    });
  }
};
