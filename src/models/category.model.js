import mongoose from "mongoose";
import autoGenerateSlug from "../utils/autoGenerateSlug.js";
const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
    },
    description: {
        type: String
    }
})
categorySchema.pre("save", function ()
{
    this.slug = autoGenerateSlug(this.name);
})

export default mongoose.model("Category", categorySchema);