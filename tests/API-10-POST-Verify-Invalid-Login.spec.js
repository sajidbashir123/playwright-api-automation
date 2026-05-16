import { test, expect } from "@playwright/test";

test("api test 10: Verify Invalid Login with POST Request", async ({
  request,
}) => {
  const response = await request.post(
    "https://automationexercise.com/api/verifyLogin",

    {
      form: {
        email: "nxn1322@gmail.com",
        password: "123456",
      },
    },
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  expect(responsebody.responseCode).toBe(404);
  expect(responsebody.message).toBe("User not found!");
});
