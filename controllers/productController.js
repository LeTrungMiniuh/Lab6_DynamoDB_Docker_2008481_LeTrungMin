const productModel = require("../models/productModel");
const generateId = require("../utils/generateId");

async function showHomePage(req, res) {
  try {
    const keyword = req.query.keyword || "";
    const products = await productModel.getAllProducts(keyword);

    res.render("products/index", {
      products,
      keyword,
      message: req.query.message || "",
      error: req.query.error || "",
    });
  } catch (error) {
    console.error(error);
    res.send("Lỗi khi tải danh sách sản phẩm");
  }
}

function showCreateForm(req, res) {
  res.render("products/create", {
    error: "",
    oldData: {},
  });
}

async function createNewProduct(req, res) {
  try {
    const { name, price, unit_in_stock } = req.body;

    if (!name || !price || !unit_in_stock) {
      return res.render("products/create", {
        error: "Vui lòng nhập đầy đủ thông tin",
        oldData: req.body,
      });
    }

    if (Number(price) < 0 || Number(unit_in_stock) < 0) {
      return res.render("products/create", {
        error: "Giá và số lượng phải lớn hơn hoặc bằng 0",
        oldData: req.body,
      });
    }

    const newProduct = {
      id: generateId(),
      name: name.trim(),
      price: Number(price),
      unit_in_stock: Number(unit_in_stock),
      url_image: req.file ? `/uploads/${req.file.filename}` : "",
    };

    await productModel.createProduct(newProduct);
    res.redirect("/?message=Thêm sản phẩm thành công");
  } catch (error) {
    console.error(error);
    res.redirect("/?error=Thêm sản phẩm thất bại");
  }
}

async function showProductDetail(req, res) {
  try {
    const { id } = req.params;
    const product = await productModel.getProductById(id);

    if (!product) {
      return res.send("Không tìm thấy sản phẩm");
    }

    res.render("products/detail", { product });
  } catch (error) {
    console.error(error);
    res.send("Lỗi khi xem chi tiết sản phẩm");
  }
}

async function showEditForm(req, res) {
  try {
    const { id } = req.params;
    const product = await productModel.getProductById(id);

    if (!product) {
      return res.send("Không tìm thấy sản phẩm");
    }

    res.render("products/edit", {
      product,
      error: "",
    });
  } catch (error) {
    console.error(error);
    res.send("Lỗi khi tải form sửa");
  }
}

async function updateExistingProduct(req, res) {
  try {
    const { id } = req.params;
    const oldProduct = await productModel.getProductById(id);

    if (!oldProduct) {
      return res.send("Không tìm thấy sản phẩm");
    }

    const { name, price, unit_in_stock } = req.body;

    if (!name || !price || !unit_in_stock) {
      return res.render("products/edit", {
        product: {
          ...oldProduct,
          ...req.body,
        },
        error: "Vui lòng nhập đầy đủ thông tin",
      });
    }

    if (Number(price) < 0 || Number(unit_in_stock) < 0) {
      return res.render("products/edit", {
        product: {
          ...oldProduct,
          ...req.body,
          url_image: oldProduct.url_image,
        },
        error: "Giá và số lượng phải lớn hơn hoặc bằng 0",
      });
    }

    const updatedProduct = {
      name: name.trim(),
      price: Number(price),
      unit_in_stock: Number(unit_in_stock),
      url_image: req.file ? `/uploads/${req.file.filename}` : oldProduct.url_image,
    };

    await productModel.updateProduct(id, updatedProduct);
    res.redirect("/?message=Cập nhật sản phẩm thành công");
  } catch (error) {
    console.error(error);
    res.redirect("/?error=Cập nhật sản phẩm thất bại");
  }
}

async function deleteExistingProduct(req, res) {
  try {
    const { id } = req.params;
    await productModel.deleteProduct(id);
    res.redirect("/?message=Xóa sản phẩm thành công");
  } catch (error) {
    console.error(error);
    res.redirect("/?error=Xóa sản phẩm thất bại");
  }
}

module.exports = {
  showHomePage,
  showCreateForm,
  createNewProduct,
  showProductDetail,
  showEditForm,
  updateExistingProduct,
  deleteExistingProduct,
};