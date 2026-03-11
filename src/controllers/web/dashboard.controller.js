import Category from "../../models/category.model.js"
import Product from "../../models/product.model.js"
class DashboardController
{
    renderDashboard = async (req, res) =>
    {
        try {

            const totalProducts = await Product.countDocuments();
            const totalCategories = await Category.countDocuments();
            return res.render("dashboard.view.ejs", { totalCategories, totalProducts });

        } catch (error) {
            console.log(error);
            res.status(500).send("Server Error");
        }
    }
}

export default new DashboardController();