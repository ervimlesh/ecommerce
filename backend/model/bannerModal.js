import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    mainImages: [{ img: { type: String } }],
  },
  { timestamps: true }
);

export default mongoose.model("Banner", bannerSchema);
