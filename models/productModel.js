const {
  ScanCommand,
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
} = require("@aws-sdk/lib-dynamodb");
const { docClient } = require("../config/dynamodb");
require("dotenv").config();

const tableName = process.env.PRODUCTS_TABLE;

async function getAllProducts(keyword = "") {
  const params = {
    TableName: tableName,
  };

  const result = await docClient.send(new ScanCommand(params));
  let items = result.Items || [];

  if (keyword) {
    const lowerKeyword = keyword.toLowerCase();
    items = items.filter((item) =>
      item.name && item.name.toLowerCase().includes(lowerKeyword)
    );
  }

  return items;
}

async function getProductById(id) {
  const params = {
    TableName: tableName,
    Key: { id },
  };

  const result = await docClient.send(new GetCommand(params));
  return result.Item;
}

async function createProduct(product) {
  const params = {
    TableName: tableName,
    Item: product,
  };

  return await docClient.send(new PutCommand(params));
}

async function updateProduct(id, product) {
  const params = {
    TableName: tableName,
    Key: { id },
    UpdateExpression: `
      SET #name = :name,
          price = :price,
          unit_in_stock = :unit_in_stock,
          url_image = :url_image
    `,
    ExpressionAttributeNames: {
      "#name": "name",
    },
    ExpressionAttributeValues: {
      ":name": product.name,
      ":price": product.price,
      ":unit_in_stock": product.unit_in_stock,
      ":url_image": product.url_image,
    },
  };

  return await docClient.send(new UpdateCommand(params));
}

async function deleteProduct(id) {
  const params = {
    TableName: tableName,
    Key: { id },
  };

  return await docClient.send(new DeleteCommand(params));
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};