import { LogIn } from "../Pages/LogIn.js";

let logIn

try {
  logIn = new LogIn();
  await logIn.navigateTo(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await logIn.EnterUserName("Admin");
  await logIn.EnterPassword("admin123");
  await logIn.ClickLogInButton();
} catch (error) {
  console.error(error);
}
