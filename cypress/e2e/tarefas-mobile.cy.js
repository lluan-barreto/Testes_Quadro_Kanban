describe('Tarefas no Quadro via Mobile', () => {
  beforeEach(() => {
    cy.viewport('iphone-6');
    cy.visit('/');
    cy.get('.sc-jqUVSM').click;
    cy.get('.sc-jqUVSM').type('Quadro de Teste');
    cy.get('.btn').contains('Adicionar Lista').click();
  });
        //CRIAR E APAGAR TAREFAS//
  it('Permite adicionar tarefas dentro da nova tabela', () => {
    cy.get('.drop-list > :nth-child(4)').contains('Adicionar Tarefa').click();
    cy.get('.sc-gsnTZi').type('Nova Tarefa 1{enter}');
    cy.contains('Nova Tarefa 1').should('be.visible');
  });

  it('Permite apagar tarefas dentro da nova tabela', () => {
    cy.get('.drop-list > :nth-child(4)').contains('Adicionar Tarefa').click();
    cy.get('.sc-gsnTZi').type('Nova Tarefa 1{enter}');
    cy.contains('Nova Tarefa 1').should('be.visible');
    cy.get(':nth-child(4) > .board-cards > .sc-gKXOVf').trigger('mouseover').find('.trash').click({ force: true });
    cy.contains('Nova Tarefa 1').should('have.length.lessThan', 1);
  });

  it('Permite apagar tarefas dentro de tabelas já existentes', () => {
    cy.get(':nth-child(1) > .board-cards > :nth-child(1)').trigger('mouseover').find('.trash').click({ force: true });
    cy.contains('Documentar padrões mobile').should('have.length.lessThan', 1);
  });

        //CRIAR E APAGAR TAGS DENTRO DAS TAREFAS//
  it('Criar Tags dentro de tarefas na nova tabela', () => {
    cy.get('.drop-list > :nth-child(4)').contains('Adicionar Tarefa').click();
    cy.get('.sc-gsnTZi').type('Nova Tarefa 1{enter}');
    cy.get('.drop-list > :nth-child(4)').contains('Nova Tarefa 1').click();
    cy.get('.sc-jSMfEi').contains('Adicionar nova Tag').click();
    cy.get('#\\30 Color').click();
    cy.get('.sc-gsnTZi').type('Tag 001{enter}');
    cy.get('body').click(0, 0);
    cy.contains('Tag 001').should('be.visible');
  });

  it('Criar Tarefas e Tags dentro de tabelas já existentes', () => {
    cy.get('.drop-list > :nth-child(2)').contains('Adicionar Tarefa').click();
    cy.get('.sc-gsnTZi').type('Tarefa Teste{enter}');
    cy.contains('Tarefa Teste').should('be.visible');
    cy.get('.drop-list > :nth-child(2)').contains('Tarefa Teste').click();
    cy.get('.sc-jSMfEi').contains('Adicionar nova Tag').click();
    cy.get('#\\31 Color').click();
    cy.get('.sc-gsnTZi').type('Tag 002{enter}');
    cy.get('body').click(0, 0);
    cy.contains('Tag 002').should('be.visible');
  });

  it('Criar Tags dentro de tarefas já existentes', () => {
    cy.get('.drop-list > :nth-child(2)').contains('Wireframe das telas').click();
    cy.get('.sc-jSMfEi').contains('Adicionar nova Tag').click();
    cy.get('#\\31 Color').click();
    cy.get('.sc-gsnTZi').type('Tag 00{enter}');
    cy.get('body').click(0, 0);
    cy.contains('Tag 00').should('be.visible');
  });

        //MUDANDO NOME DAS TASKS//
  it('Editando nome das tasks', () => {
    cy.get('.drop-list > :nth-child(2)').contains('Wireframe das telas').click();
    cy.get('.sc-jSMfEi').contains('Wireframe das telas').click();
    cy.get('.sc-gsnTZi').type('Editando Task{enter}');
    cy.get('body').click(0, 0);
    cy.contains('Editando Task').should('be.visible');
  });
});