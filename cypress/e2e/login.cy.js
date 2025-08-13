describe('Acesso ao Quadro Kanban', () => {
     //TELA INICIAL//
  it('Deve carregar a página inicial e exibir o título', () => {
    cy.visit('/');
    cy.contains('Quadro Kanban').should('be.visible');
  });

  it('Mudar tema da página', () => {
    cy.visit('/');
    cy.get('.react-switch-bg').click();
    cy.contains('Quadro Kanban').should('be.visible');
  });

      //TESTE DE RESPONSIVIDADE//
  it('Responsividade Mobile', () => {
    cy.viewport('iphone-6');
    cy.visit('/');
    cy.get('.react-switch-bg').click();
    cy.contains('Quadro Kanban').should('be.visible');
    //Layout ok,sem nenhum bug ou inconsistência
  });

});