import { test, expect } from "@playwright/test";

test("api test 9: Verify Login with DELETE Request", async ({ request }) => {
  const response = await request.delete(
    "https://automationexercise.com/api/verifyLogin",
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(405);
  expect(responsebody.message).toBe("This request method is not supported.");
});
