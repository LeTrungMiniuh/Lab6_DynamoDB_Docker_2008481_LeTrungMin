const { CreateTableCommand, DescribeTableCommand } = require("@aws-sdk/client-dynamodb");
const { client } = require("./config/dynamodb");
require("dotenv").config();

const tableName = process.env.PRODUCTS_TABLE;

async function createTable() {
  try {
    await client.send(new DescribeTableCommand({ TableName: tableName }));
    console.log("Table đã tồn tại");
  } catch (err) {
    if (err.name === "ResourceNotFoundException") {
      const params = {
        TableName: tableName,
        KeySchema: [
          { AttributeName: "id", KeyType: "HASH" }
        ],
        AttributeDefinitions: [
          { AttributeName: "id", AttributeType: "S" }
        ],
        BillingMode: "PAY_PER_REQUEST"
      };

      await client.send(new CreateTableCommand(params));
      console.log("Tạo bảng thành công");
    } else {
      console.error(err);
    }
  }
}

createTable(); 