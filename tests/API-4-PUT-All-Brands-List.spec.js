import { test, expect } from "@playwright/test";

test("api test 4", async ({ request }) => {
  const response = await request.put(
    "https://automationexercise.com/api/brandsList",
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(405);
  expect(responsebody.message).toBe("This request method is not supported.");
});
