class LoginPage {
    constructor(page) {
        this.page = page
    }


    async gotoLoginPage() {
        await this.page.goto(`${process.env.BASE_URL}`)
    }
}


module.exports = { LoginPage }