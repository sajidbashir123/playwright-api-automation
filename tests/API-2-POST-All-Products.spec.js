import { test, expect } from "@playwright/test";

test("API 2: Post All Products", async ({ request }) => {
  const response = await request.post(
    "https://automationexercise.com/api/productsList",
  );
  //expect(response.status()).toBe(200);
  const responsebody = await response.json();
  console.log(responsebody);
  expect(responsebody.responseCode).toBe(405);
  expect(responsebody.message).toBe("This request method is not supported.");
});
