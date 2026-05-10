describe('My Second Test', () => {
  it('Checkouts', () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    //checkboxes
    //checking 1st option and adding assertion to be checked
    cy.get('#checkBoxOption1').check().should('be.checked').and('have.value','option1')
    //unchecking 1st oprion and adding aasertions
    cy.get('#checkBoxOption1').uncheck().should('not.be.checked');
    //check 2 items at once, check has a list of array
    cy.get('input[type="checkbox"]').check(['option2','option3']);

    //static dropdown
    cy.get('select').select('option2').should('have.value','option2');

    //dynamic dropdown
    cy.get('#autocomplete').type('ind');
    cy.get('.ui-menu-item div').each(($e1, index, $list)=>{
      if($e1.text()==="India") {
        $e1.click();
      }
    })
    cy.get('#autocomplete').should('have.value','India');

    //radio buttons
    cy.get('[value="radio2"]').check().should('be.checked');
  })
})