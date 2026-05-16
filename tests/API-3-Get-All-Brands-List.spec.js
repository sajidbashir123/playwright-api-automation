import { test, expect } from "@playwright/test";

test("api test 3", async ({ request }) => {
  const response = await request.get(
    "https://automationexercise.com/api/brandsList",
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(200);
  expect(responsebody.brands).toBeInstanceOf(Array);
  expect(responsebody.brands.length).toBeGreaterThan(0);
  expect(responsebody.brands[0]).toHaveProperty("id", 1);
  expect(responsebody.brands[0]).toHaveProperty("brand", "Polo");
});
