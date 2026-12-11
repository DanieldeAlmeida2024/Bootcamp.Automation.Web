// Comportamento local da fixture Cypress: não há requisição nem login real.
const formulario = document.getElementById('login');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const status = document.getElementById('status');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (!email.validity.valid || !senha.validity.valid) {
    status.dataset.resultado = 'invalido';
    status.textContent = email.validity.valueMissing || senha.validity.valueMissing
      ? 'Preencha o e-mail e a senha.'
      : 'Informe um e-mail válido.';
    const campoInvalido = email.validity.valid ? senha : email;
    campoInvalido.focus();
    return;
  }

  const sucesso = email.value === 'aluno@example.test' && senha.value === 'senha-sintetica';
  status.dataset.resultado = sucesso ? 'sucesso' : 'falha';
  status.textContent = sucesso ? 'Login de demonstração concluído' : 'Credenciais inválidas';
});
