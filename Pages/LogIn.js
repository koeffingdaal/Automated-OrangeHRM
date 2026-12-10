import { Base } from "./Base.js";
import { By, until } from "selenium-webdriver";

class LogIn extends Base {
  constructor() {
    super();

    this.userName = By.name("username");
    this.passWord = By.name("password");
    this.logInButton = By.css("button.orangehrm-login-button");
  }

  async EnterUserName(username) {
    await this.driver.wait(until.elementLocated(this.userName), 7000);

    await this.driver.findElement(this.userName).sendKeys(username);
  }

  async EnterPassword(password) {
    await this.driver.wait(until.elementLocated(this.passWord), 7000);

    await this.driver.findElement(this.passWord).sendKeys(password);
  }

  async ClickLogInButton() {
    await this.driver.wait(until.elementLocated(this.logInButton), 7000);

    await this.driver.findElement(this.logInButton).click();
  }
}

// let logIn = new LogIn();
// await logIn.navigateTo(
//   "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
// );
// await logIn.EnterUserName("Admin");
// await logIn.EnterPassword("admin123");
// await logIn.ClickLogInButton();


export {LogIn}

