describe('Login didático — comportamento no navegador', () => {
  beforeEach(() => cy.visit('http://127.0.0.1:3010'));

  it('aceita conta sintética', () => {
    cy.get('#email').type('aluno@example.test');
    cy.get('#senha').type('senha-sintetica');
    cy.get('button[type=submit]').click();
    cy.get('#status').should('have.attr', 'data-resultado', 'sucesso')
      .and('contain.text', 'Login de demonstração concluído');
  });

  it('recusa credencial incorreta', () => {
    cy.get('#email').type('aluno@example.test');
    cy.get('#senha').type('senha-errada');
    cy.get('button[type=submit]').click();
    cy.get('#status').should('have.attr', 'data-resultado', 'falha')
      .and('contain.text', 'Credenciais inválidas');
  });

  it('avisa sobre campos obrigatórios e aceita correção no mesmo formulário', () => {
    cy.get('#email').type('aluno@example.test');
    cy.get('button[type=submit]').click();
    cy.get('#status').should('have.attr', 'data-resultado', 'invalido')
      .and('contain.text', 'Preencha o e-mail e a senha');
    cy.focused().should('have.attr', 'id', 'senha');
    cy.get('#senha').type('senha-sintetica');
    cy.get('button[type=submit]').click();
    cy.get('#status').should('have.attr', 'data-resultado', 'sucesso');
  });

  it('avisa sobre o formato de e-mail antes de comparar credenciais', () => {
    cy.get('#email').type('email-sem-dominio');
    cy.get('#senha').type('senha-sintetica');
    cy.get('button[type=submit]').click();
    cy.get('#status').should('have.attr', 'data-resultado', 'invalido')
      .and('contain.text', 'Informe um e-mail válido');
    cy.focused().should('have.attr', 'id', 'email');
  });
});
