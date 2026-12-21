const { match } = require("node:assert");

class UserRegistration {
    constructor(page)
    {
        this.page=page;
        this.email = page.getByPlaceholder('you@email.com');
        this.password = page.getByPlaceholder('Min 8 chars, uppercase, number & symbol');
        this.confirmPassword = page.getByPlaceholder('Repeat your password');
        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    }

    async createAccount(email,password,confirmpassword)
    {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmpassword);
        await this.createAccountButton.click();
    }
    
}
module.exports={UserRegistration};