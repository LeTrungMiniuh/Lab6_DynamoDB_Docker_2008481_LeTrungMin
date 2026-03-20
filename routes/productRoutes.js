const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const upload = require("../middlewares/uploadMiddleware");

router.get("/", productController.showHomePage);

router.get("/products/create", productController.showCreateForm);
router.post("/products/create", upload.single("url_image"), productController.createNewProduct);

router.get("/products/edit/:id", productController.showEditForm);
router.post("/products/edit/:id", upload.single("url_image"), productController.updateExistingProduct);

router.post("/products/delete/:id", productController.deleteExistingProduct);

router.get("/products/:id", productController.showProductDetail);

module.exports = router;