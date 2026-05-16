import { test, expect } from "@playwright/test";

test("api test 5", async ({ request }) => {
  const response = await request.post(
    "https://automationexercise.com/api/searchProduct",
    {
      form: {
        search_product: "Top",
      },
    },
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(200);
  expect(responsebody.products).toBeInstanceOf(Array);
  expect(responsebody.products.length).toBeGreaterThan(1);
  expect(responsebody.products[0]).toHaveProperty(
    "id",
    "name",
    "price",
    "brand",
    "category",
  );
  expect(responsebody.products[0].name).toContain("Top");
});
