# ZBRA Password Engine Challenge

Aplicação Angular que valida uma senha conforme regras específicas de segurança e permite ao usuário enviar nome, email e senha para uma API REST.

## Índice

- [Estrutura do Projeto](#estrutura-do-projeto)
- [Solução](#solução)
- [Tecnologias e Padrões](#tecnologias-e-padrões)
- [Instalação](#instalação)
- [Uso](#uso)
- [Regras de Senha](#regras-de-senha)
- [Responsividade e Protótipo](#responsividade-e-protótipo)
- [Testes](#testes)
- [Acessibilidade](#acessibilidade)
- [GitHub Actions](#github-actions)
- [Ferramentas de IA utilizadas](#ferramentas-de-ia-utilizadas)

---

## Estrutura do Projeto

```plaintext
src/app/
 ├── core/               # Modelos e serviço HTTP (API)
 ├── domain/             # Engine de validação e regras de senha
 │   └── password/
 │       └── rules/      # Uma classe por regra
 ├── application/        # Facade: orquestração entre UI e domínio
 └── features/           # Componentes de UI
     └── password-registration/
         ├── password-registration-form/
         └── password-checklist/
e2e/
 └── cypress/
     ├── e2e/            # Testes E2E
     └── page-objects/   # Page Objects
```

---

## Solução

O desafio exige que as regras de senha possam ser adicionadas ou removidas facilmente. Para isso, foi adotado o padrão **Strategy**: cada regra é uma classe independente que implementa uma interface comum. A engine de validação apenas executa as regras que recebe via injeção de dependência — sem conhecer nenhuma delas diretamente.

Para registrar as regras, o Angular's **multi-provider** é utilizado. Isso significa que adicionar ou remover uma regra exige apenas incluir ou excluir um provider, sem tocar na engine, no componente ou em qualquer outro arquivo.

A camada de **Application (Facade)** desacopla completamente a UI da lógica de negócio: o componente não conhece a engine, as regras nem o serviço de API — tudo é mediado pela facade, que também gerencia o estado do formulário, o loading e o tratamento de erros.

---

## Tecnologias e Padrões

| Tecnologia / Padrão | Uso |
|---|---|
| Angular 20 | Framework principal |
| Reactive Forms | Gerenciamento e validação do formulário |
| Signals + `resource` API | Estado reativo e submissão assíncrona sem RxJS extra |
| Zoneless (`provideZonelessChangeDetection`) | Detecção de mudanças eficiente, sem Zone.js |
| TypeScript | Tipagem estática em toda a aplicação |
| SCSS + BEM | Estilização modular e escalável |
| Strategy Pattern | Regras de senha extensíveis sem modificar código existente |
| Facade Pattern | Isolamento da UI em relação ao domínio e infraestrutura |
| Jest | Testes unitários |
| Cypress | Testes end to end |
| Conventional Commits + semver | Padronização do histórico de commits e versionamento |

---

## Instalação

### Pré-requisitos

- Node.js (v22+)
- npm

### Passos

1. Clone o repositório:

   ```bash
   git clone https://github.com/zbra-repos/rodrigodebossans_2026-03-16.git zbra-password-engine-challenge && cd zbra-password-engine-challenge
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

---

## Uso

### Servidor de desenvolvimento

```bash
npm start
```

Acesse `http://localhost:4200`.

### Build de produção

```bash
npm run build
```

---

## Regras de Senha

As regras atualmente implementadas são:

- A senha deve conter exatamente 6 dígitos numéricos
- A senha deve estar entre 184759 e 856920
- Deve conter dois dígitos adjacentes iguais (ex.: `22` em `122346`)
- Os dígitos não devem decrescer da esquerda para a direita (ex.: `111237` é válido, `236775` não é)

### Como adicionar uma nova regra

1. Crie uma classe em `src/app/domain/password/rules/` implementando `PasswordValidationRule`:

   ```ts
   @Injectable()
   export class PasswordMinSumRule implements PasswordValidationRule {
     validate(password: string): PasswordRuleResult {
       const sum = password.split('').reduce((acc, d) => acc + Number(d), 0);
       return {
         valid: sum >= 10,
         message: 'A soma dos dígitos deve ser pelo menos 10',
       };
     }
   }
   ```

2. Registre a regra via multi-provider em `password-registration-form.component.ts`:

   ```ts
   { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordMinSumRule, multi: true }
   ```

Nenhuma outra alteração é necessária. A engine e o checklist se adaptam automaticamente.

### Como remover uma regra

Remova o provider correspondente de `password-registration-form.component.ts` e delete o arquivo da regra. Nenhum outro arquivo precisa ser alterado.

---

## Responsividade e Protótipo

O layout foi desenvolvido com fidelidade aos mockups fornecidos no desafio, cobrindo os cinco estados da aplicação:

- Estado inicial (formulário vazio)
- Formulário válido pronto para envio
- Senha inválida com checklist de erros
- Envio realizado com sucesso
- Falha no envio

A responsividade é implementada via SCSS com breakpoint em `520px`, adaptando espaçamentos e o layout do formulário para resoluções mobile, conforme o protótipo fornecido.

---

## Testes

### Unitários (Jest)

```bash
npm test           # executa os testes
npm run test:cov   # executa com relatório de cobertura
```

Os testes cobrem três níveis:

- **Regras de senha** — cada regra possui testes isolados para casos válidos e inválidos, garantindo que a lógica de cada uma está correta independentemente das demais
- **Engine de validação** — testa o comportamento conjunto das regras, verificando que a engine agrega e retorna os resultados corretamente
- **Facade e componentes** — testa o formulário, a integração com a engine e o fluxo de submissão, incluindo estados de loading, sucesso e erro

### End to End (Cypress)

```bash
npm run e2e        # modo interativo
npm run e2e:run    # headless (CI)
```

Os testes E2E utilizam **Page Objects** para abstrair os seletores `data-cy`, mantendo os testes legíveis e fáceis de manter. Os cenários cobertos incluem:

- Estado inicial da página
- Validação de cada campo (nome, email, senha)
- Checklist de validação em tempo real
- Habilitar/desabilitar botão de submit
- Submissão com sucesso (HTTP 201)
- Erro HTTP 500
- Erro de rede (offline)
- Atributos de acessibilidade (ARIA)

---

## Acessibilidade

O formulário foi desenvolvido com acessibilidade como requisito, não como adição. Os principais cuidados aplicados:

- `aria-labelledby` associa o título ao formulário
- `aria-invalid` é aplicado dinamicamente nos campos com erro, apenas após interação do usuário
- `aria-describedby` conecta cada input às suas mensagens de erro e ao checklist de senha
- `aria-busy` sinaliza o estado de loading durante o envio
- O checklist de validação usa `aria-live="polite"` para anunciar mudanças em tempo real
- A região de feedback de submissão usa `aria-live="polite"` com `aria-atomic="true"`

Todos os elementos interativos possuem atributos `data-cy`, que também servem como âncoras semânticas para os testes E2E.

---

## GitHub Actions

Dois workflows automatizam a qualidade e o versionamento do projeto:

### CI (`ci.yml`)

Executado em todo Pull Request aberto para `main`. Garante que nenhuma mudança quebre o projeto antes de ser integrada:

1. Instala as dependências
2. Executa o lint
3. Roda os testes unitários com cobertura e faz upload do relatório como artefato
4. Sobe a aplicação e roda os testes E2E com Cypress
5. Executa o build de produção

### Release Please (`release-please.yml`)

Executado a cada push em `main`. Automatiza o versionamento e o changelog com base nos commits seguindo **Conventional Commits**:

- `feat` → incrementa versão minor
- `fix` → incrementa versão patch
- `feat!` / `BREAKING CHANGE` → incrementa versão major

---

## Ferramentas de IA utilizadas

O projeto contou com o apoio de três ferramentas de IA em diferentes etapas:

- **ChatGPT** — utilizado na fase de definição de arquitetura, para discutir e validar as decisões de design como o uso de Strategy Pattern, a separação em camadas e o papel da facade
- **GitHub Copilot** — utilizado durante o desenvolvimento para autocompletar código, acelerar a escrita de classes e reduzir código repetitivo
- **Claude Code** — utilizado para sugestões e geração dos testes automatizados, tanto unitários quanto E2E, incluindo a estrutura de Page Objects e os cenários de acessibilidade

Todo o código gerado foi revisado manualmente e compreendido integralmente antes de ser integrado ao projeto.