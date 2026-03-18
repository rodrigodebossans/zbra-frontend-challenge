# Plano de Implementação — ZBRA Frontend Challenge

## Objetivo

Criar uma página web que valide uma senha conforme regras específicas e permita ao usuário enviar nome, email e senha para uma API REST.

---

## Tecnologias

- **Angular 20** com Reactive Forms e Signals
- **TypeScript**
- **SCSS** com metodologia BEM
- **Jest** para testes unitários
- **Cypress** para testes end to end

---

## Arquitetura

A aplicação será organizada em camadas para garantir separação de responsabilidades, testabilidade e facilidade de evolução das regras de negócio.

- **`core`** — infraestrutura: modelos e serviço de API
- **`domain`** — regras de senha e engine de validação
- **`application`** — facade orquestrando formulário, validação e submissão
- **`features`** — componentes de UI

---

## Validação de senha

As regras serão implementadas com o padrão **Strategy**, permitindo adicionar ou remover regras sem modificar código existente. Cada regra será uma classe independente registrada via **multi-provider** do Angular.

Regras a implementar:

- A senha deve conter exatamente 6 dígitos numéricos
- A senha deve estar entre 184759 e 856920
- Deve conter dois dígitos adjacentes iguais
- Os dígitos não devem decrescer da esquerda para a direita

---

## Application Layer (Facade)

Uma facade será responsável por desacoplar a UI da lógica de negócio, centralizando:

- Definição e estado do formulário reativo
- Delegação da validação para a engine de domínio
- Gerenciamento do estado de loading
- Orquestração da chamada à API e tratamento de erros

O componente de UI consumirá apenas a facade, sem conhecimento direto da engine, das regras ou do serviço de API.

---

## Formulário

- Campos: nome (obrigatório), email (obrigatório, formato válido) e senha (válida pelas regras)
- Botão de submit desabilitado enquanto o formulário estiver inválido
- Todos os campos e botão desabilitados durante o envio
- Feedback visual de sucesso ou erro após a submissão

---

## UX

- Checklist de validação exibido em tempo real conforme o usuário digita a senha
- Campo de senha aceita apenas dígitos numéricos
- Estado de loading visível durante o envio
- Design responsivo para desktop e mobile

---

## Testes

- **Unitários** para cada regra de senha, engine de validação, facade e componentes
- **E2E** cobrindo fluxo completo: validações de campo, submissão com sucesso, erros HTTP e acessibilidade