describe('Автоматизація math.html (suninjuly)', () => {
    it('зчитує x, обчислює функцію, заповнює форму та відправляє її', () => {
        cy.visit('http://suninjuly.github.io/math.html');

        cy.get('#input_value')
        .invoke('text')
        .then((text) => {
            const x = parseFloat(text.trim());
            const result = Math.log(Math.abs(12 * Math.sin(x)));
            cy.get('#answer').clear().type(String(result));
        });
        cy.get('#robotCheckbox').check({ force: true });
        cy.get('#robotsRule').check({ force: true });
        cy.get('button[type="submit"]').click();
    });
});