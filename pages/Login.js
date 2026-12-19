exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page;
        this.username_textbox = page.locator('#username');
        this.password_textbox = page.locator('#password');
        this.login_button = page.getByRole('button', { name: 'Log in' });
        this.registration_email_textbox = page.locator('#reg_email');
        this.registration_password_textbox = page.locator('#reg_password');
        this.register_button = page.getByRole('button', { name: 'Register' });
    }
    
    async gotoLoginPage(){
        await this.page.goto('https://demostore.supersqa.com/my-account/');
    }

    async login(username, password){
        await this.username_textbox.fill(username);
        await this.page.waitForTimeout(2000);
        await this.password_textbox.fill(password);
        await this.page.waitForTimeout(2000);
        await this.login_button.click();
        await this.page.waitForTimeout(2000);
    }

    async register(email, password) {
        await this.registration_email_textbox.fill(email);
        await this.page.waitForTimeout(2000);
        await this.registration_password_textbox.fill(password);
        await this.page.waitForTimeout(2000);
        await this.register_button.click();
        await this.page.waitForTimeout(2000);
    }

}