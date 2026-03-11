
import Category from "../../models/category.model.js"


class CategoryController
{
    getCategory = async (req, res) =>
    {
        try {
            const categories = await Category.find();

            if (categories) {
                return res.send({
                    success: true,
                    message: "categories are fetched successfully",
                    data: categories
                })
            }

            throw new Error("unable to fetched categories");
        } catch (error) {
            console.log(error);
            return res.send({
                success: false,
                message: error.message,
            })
        }

    }

    getCategoryById = async (req, res) =>
    {

        const { categoryId } = req.params;
        try {
            const category = await Category.findById(categoryId);

            if (category) {
                return res.send({
                    success: true,
                    message: "categories are fetched successfully",
                    data: category
                })
            }

            throw new Error("unable to fetched the category");
        } catch (error) {
            console.log(error);
            return res.send({
                success: false,
                message: error.message,
            })
        }

    }
    createCategory = async (req, res) =>
    {

        try {
            const newCategoryPayload = req.body;
            const newCategory = Category.create(newCategoryPayload);
            if (newCategory) {
                return res.send({
                    success: true,
                    message: "new category has been created successfully",
                    data: newCategory
                })
            }
            throw new Error("something went wrong while creating new category")

        } catch (error) {
            console.log(error);
            return res.send({
                success: false,
                message: error.message,
            })
        }
    }
}

export default new CategoryController();