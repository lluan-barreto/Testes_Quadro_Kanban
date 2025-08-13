describe('Acesso ao Quadro Kanban via Mobile', () => {
    beforeEach(() => {
    cy.viewport('iphone-6');
    cy.visit('/');
  });
        //MUDANDO TEMA//
  it('Mudar tema da página', () => {
    cy.get('.react-switch-bg').click();
    cy.contains('Quadro Kanban').should('be.visible');
  });

        //TESTANDO QUADROS//
   it('Criar um novo quadro', () => {
    cy.get('.sc-jqUVSM').click;
    cy.get('.sc-jqUVSM').type('Quadro de Teste');
    cy.get('.btn').contains('Adicionar Lista').click();
    cy.contains('Quadro de Teste').should('be.visible');
  });

  it('Permite excluir o quadro criado', () => {
    cy.get('.sc-jqUVSM').click;
    cy.get('.sc-jqUVSM').type('Quadro de Teste');
    cy.get('.btn').contains('Adicionar Lista').click();
    cy.contains('Quadro de Teste').should('be.visible');
    cy.get(':nth-child(4) > .header').find('.trash').click();
    cy.get('.drop-list > :nth-child(4)').should('have.length.lessThan', 1);
  });

  it('Permite excluir um quadro existente', () => {
    cy.get(':nth-child(1) > .header').find('.trash').click();
    cy.contains('To Do').should('have.length.lessThan', 1);
  });
});