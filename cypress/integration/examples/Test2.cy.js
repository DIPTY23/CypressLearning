describe('My Second Test', () => {
  it('Checkouts', () => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get('.search-keyword').type('ca');
    //Parent child chaining

    
    //Parent child chaining - array traversal
    cy.get('.products').as('productLocator') //alias
    cy.get('@productLocator').find('.product').each(($el, index, $list)=>{
      const textVeg = $el.find('h4.product-name').text()
      if(textVeg.includes('Cashews')) {
        cy.wrap($el).find('button').click();
      }
    })
    cy.get('.cart-icon > img').click();  
    cy.contains('PROCEED TO CHECKOUT').click();
    cy.contains('Place Order').click();
    })
})