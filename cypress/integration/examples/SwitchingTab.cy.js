describe('My switching tab Test', () => {
  it('Checkouts', () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    
    //invokes a function call directly
    //removes the target attrbute so that new tab will be opened in the same tab 
    cy.get('#opentab').invoke('removeAttr', 'target').click();
    // cy.get('#opentab').click(); //this will open into a new chrome tab

    //gives error because there is a problem with the link and cross domain
    // cy.origin("https://www.qaclickacacdemy.com", ()=> {
    //   cy.get("#navbarSupportedContent a[href*='about']").click();
    //   cy.url().should('include','qaclickacademy');
    // });
    

    //Navigate back or forward to the previous or next URL in the browser's history.
    cy.go('back');
  })
})