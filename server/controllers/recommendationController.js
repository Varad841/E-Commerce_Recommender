const Product = require('../models/Product');
const { generateExplanation } = require('../services/llmService');

// @desc    Get recommendations for a user
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
    try {
        const user = req.user;
        let products = [];

        if (process.env.DB_STATUS === 'disconnected') {
            const allProducts = require('../data/products');
            // Return first 3 as recommendation for mock
            products = allProducts.slice(0, 3).map((p, i) => new Product({ ...p, _id: i + 1 }));
        } else if (user.viewedProducts && user.viewedProducts.length > 0) {
            products = await Product.find({ _id: { $nin: user.viewedProducts } }).limit(5);
        } else {
            products = await Product.find({}).limit(5);
        }

        // Generate explanation for the first product
        const recommendationsWithExplanation = await Promise.all(products.map(async (product, index) => {
            if (index === 0) {
                const explanation = await generateExplanation(product.name, user.viewedProducts || "New User");
                // Mongoose documents are immutable, need to convert to Object
                return { ...product.toObject(), explanation };
            }
            return product.toObject();
        }));

        res.json(recommendationsWithExplanation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getRecommendations };
