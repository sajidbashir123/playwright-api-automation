import { test, expect } from "@playwright/test";
import { format } from "node:path";
test("API 7: Verify Valid Login with POST Request", async ({ request }) => {
  const response = await request.post(
    "https://automationexercise.com/api/verifyLogin",
    {
      form: {
        email: "nxn1@gmail.com",
        password: "12345",
      },
    },
  );
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  console.log(responsebody);
  expect(responsebody.responseCode).toBe(200);
  expect(responsebody.message).toBe("User exists!");
});
