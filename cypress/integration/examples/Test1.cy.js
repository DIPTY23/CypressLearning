describe('My First Test', () => {
  it('Learning cypress', () => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
    cy.get('.search-keyword').type('ca');
    //Parent child chaining

    cy.get('.products').find('.product').should('have.length',4);
    
    cy.get('.products').find('.product').eq(2).contains('ADD TO CART').click();
    //Parent child chaining - array traversal
    cy.get('.products').find('.product').each(($el, index, $list)=>{
      const textVeg = $el.find('h4.product-name').text()
      if(textVeg.includes('Cashews')) {
        cy.wrap($el).find('button').click();
      }
    })
    // Every cypress command has a ability to resolve promise on their own, but not the variable
    // const logo=cy.get('.brand')
    // cy.log(logo.text()); this is not a function, it throws error

    //assert if logo text is correctly displayed
    cy.get('.brand').should('have.text', 'GREENKART')

    cy.get('.brand').then(function(logoEl) {
      cy.log(logoEl.text()); //this is to print in logs
    })
    
  }) 
})