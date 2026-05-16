import { test, expect } from "@playwright/test";

test("api test 6: search products with no parameter", async ({ request }) => {
  const response = await request.post(
    "https://automationexercise.com/api/searchProduct",
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(400);
  expect(responsebody.message).toBe(
    "Bad request, search_product parameter is missing in POST request.",
  );
});
