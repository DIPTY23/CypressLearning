describe('Web table handle  Test', () => {
  it('table array', () => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    //traverse to whole array and gets the textb element and its index
    cy.get('tr td:nth-child(2)').each(($el, index, $list)=>{
        const text = $el.text()
        if(text.includes("Python")) {
          //then() used to resolve promise
            cy.get('tr td:nth-child(2)').eq(index).next().then(function(price){
                const priceText = price.text(); //storing the text to priceText
                expect(priceText).to.equal('25'); //comparison
            })
        }
    })
  })
})