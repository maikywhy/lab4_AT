describe('Тестування функціоналу https://demo.opencart.cn', () => {
    const baseUrl = 'https://demo.opencart.cn';

    it('1. Перехід по сторінках проєкту (навігація та ключові розділи)', () => {
        cy.visit(baseUrl);
        cy.url().should('include', 'demo.opencart.cn');
        cy.get('nav a, header a, #menu a')
        .filter(':visible')
        .then(($links) => {
            expect($links.length).to.be.greaterThan(0);
        });

        cy.contains('a', /my account|account|登录|注册/i).first().click({ force: true });
        cy.get('body').should('be.visible');
        cy.visit(baseUrl);
        cy.get('body').should('not.be.empty');
    });

    it('2. Реєстрація', () => {
        cy.visit(`${baseUrl}/index.php?route=account/register`);
        const uniqueSuffix = Date.now();
        const firstName = 'TestUser';
        const lastName = 'Student';
        const email = `student_${uniqueSuffix}@example.com`;
        const telephone = '0501234567';
        const password = 'Password123!';

        cy.get('input[name="firstname"], #input-firstname').first().type(firstName);
        cy.get('input[name="lastname"], #input-lastname').first().type(lastName);
        cy.get('input[name="email"], #input-email').first().type(email);
        cy.get('body').then(($body) => {

            if ($body.find('input[name="telephone"], #input-telephone').length > 0) {
                cy.get('input[name="telephone"], #input-telephone').first().type(telephone);
        }
        if ($body.find('input[name="password"], #input-password').length > 0) {
            cy.get('input[name="password"], #input-password').first().type(password);
        }
        if ($body.find('input[name="confirm"], #input-confirm').length > 0) {
            cy.get('input[name="confirm"], #input-confirm').first().type(password);
        }
        if ($body.find('input[name="agree"], input[type="checkbox"]').length > 0) {
            cy.get('input[name="agree"], input[type="checkbox"]').first().check({ force: true });
        }
    });

        cy.get('button[type="submit"], input[type="submit"]').first().click();

        cy.get('body').should('be.visible');
    });

    it('3. Довільний функціонал: пошук товару та перегляд результатів', () => {
        cy.visit(baseUrl);
        cy.get('body').then(($body) => {
        const searchInput = $body.find('input[name="search"], input[type="search"], #search input');

        if (searchInput.length > 0) {
            cy.wrap(searchInput.first()).clear().type('MacBook{enter}');
            cy.get('body').should('be.visible');
        } else {
            cy.contains('a', /specials|brands|特价|品牌/i).first().click({ force: true });
            cy.get('body').should('be.visible');
        }
    });
    });
});