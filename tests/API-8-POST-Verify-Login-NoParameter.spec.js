import { test, expect } from "@playwright/test";
test("api test 8: Verify Login with POST Request, No Parameter", async ({
  request,
}) => {
  const response = await request.post(
    "https://automationexercise.com/api/verifyLogin",
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  //console.log(responsebody);
  expect(responsebody.responseCode).toBe(400);
  expect(responsebody.message).toBe(
    "Bad request, email or password parameter is missing in POST request.",
  );
});
