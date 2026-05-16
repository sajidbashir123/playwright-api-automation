import { test, expect } from "@playwright/test";

/*
API 1: Get All Products List
API URL: https://automationexercise.com/api/productsList
Request Method: GET
Response Code: 200
Response JSON: All products list
*/

test("API 1: Get All Products List", async ({ request }) => {
  const response = await request.get(
    "https://automationexercise.com/api/productsList",
  );
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  //console.log(responseBody);
  expect(responseBody.responseCode).toBe(200);
  expect(responseBody.products).toBeInstanceOf(Array);
  expect(responseBody.products.length).toBeGreaterThan(0);
  expect(responseBody.products[0]).toHaveProperty("id", 1);
  expect(responseBody.products[0]).toHaveProperty("name", "Blue Top");
  expect(responseBody.products[0]).toHaveProperty("price", "Rs. 500");
  expect(responseBody.products[0]).toHaveProperty("brand", "Polo");
});
