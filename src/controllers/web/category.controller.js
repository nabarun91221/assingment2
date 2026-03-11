import Category from "../../models/category.model.js";
class CategoryControllerForWeb
{
    renderCategories = async (req, res) =>
    {
        try {
            const categories = await Category.find();
            res.render("categories.view.ejs", { categories })
        } catch {
            console.log(error);
            return res.end();
        }
    }

    renderCreateCategoryForm = async (req, res) =>
    {
        try {

            res.render("CategoryForm.view.ejs", { category: null });

        } catch (error) {
            console.log(error);
            req.flash("error", `${error.message}`);
        }

    }
    submitCreateCategoryForm = async (req, res) =>
    {
        try {
            const newCategoryPayload = req.body;
            console.log(newCategoryPayload);
            if (newCategoryPayload) {
                const updatedCategory = await Category.create({ ...newCategoryPayload });
                if (updatedCategory) {
                    req.flash("success", "category added successfully!");
                    return res.redirect("/web/categories");
                }
            }

        } catch (error) {
            req.flash("error", `${error.message}`);
            return res.redirect("/web/category/add");
        }
    }

    renderEditCategoryForm = async (req, res) =>
    {
        try {
            const { categoryId } = req.params;
            const category = await Category.findById(categoryId);
            if (category) {
                res.render("CategoryForm.view.ejs", { category });
            }

        } catch (error) {
            console.log(error);
            req.flash("error", `${error.message}`);
        }

    }
    submitEditCategoryForm = async (req, res) =>
    {
        try {
            const { categoryId } = req.params;
            const updateCategoryPayload = req.body;
            if (categoryId && updateCategoryPayload) {
                const updatedCategory = await Category.findByIdAndUpdate(categoryId, { ...updateCategoryPayload });
                if (updatedCategory) {
                    req.flash("success", "category edited successfully!");
                    return res.redirect("/web/categories");
                }
            }

        } catch (error) {
            req.flash("error", `${error.message}`);
            return res.redirect("/web/categories");
        }
    }
}
export default new CategoryControllerForWeb();