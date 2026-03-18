# CLAUDE.md

## Contexto

Implementação do desafio **ZBRA Frontend Challenge** em Angular 20.

> Para objetivos, requisitos e decisões de design, consulte [plan.md](./plan.md).

---

## Estrutura de pastas

```
app/
 ├── core/          # modelos e serviço HTTP
 ├── domain/        # engine e regras de senha
 ├── application/   # facade (PasswordRegistrationFacade)
 └── features/      # componentes de UI
```

---

## Princípios a seguir

- Single Responsibility Principle (SRP)
- Open/Closed Principle (OCP)
- Separation of Concerns
- Composition over inheritance

---

## Validação de senha

Cada regra deve ser uma classe independente com responsabilidade única. A interface deve retornar, além do resultado da validação, a mensagem associada à regra — permitindo que a UI exiba o feedback sem conhecer os detalhes de cada regra.

A engine deve ser um serviço que agrega e executa todas as regras, retornando o resultado individual de cada uma e um indicador geral de validade.

Novas regras devem poder ser adicionadas sem modificar a engine ou qualquer outro código existente.

---

## Application Layer (Facade)

A facade deve ser o único ponto de contato da UI com o restante da aplicação. Nenhum componente deve acessar diretamente a engine, as regras ou o serviço de API.

---

## Angular 20

Preferir os recursos modernos do framework: Signals para estado reativo, a `resource` API para operações assíncronas e detecção de mudanças zoneless.

---

## CSS

Seguir metodologia BEM com SCSS. O layout deve ser responsivo, adaptando-se a resoluções mobile.

---

## Acessibilidade

O formulário deve ser acessível por leitores de tela. Campos devem comunicar seus estados (inválido, ocupado) via atributos ARIA. Mensagens de feedback dinâmico devem usar regiões `aria-live`. Elementos interativos devem ter seletores `data-cy` para testes E2E.

---

## API

Enviar os dados via `POST` para o endpoint definido. Considerar sucesso apenas com HTTP `201`. Erros HTTP e falha de rede devem gerar mensagens distintas e compreensíveis ao usuário.

---

## Commits

Seguir o padrão **Conventional Commits** em conjunto com **Semantic Versioning (semver)**. O tipo do commit determina o impacto na versão:

- `feat` → incrementa versão minor (`1.x.0`)
- `fix` → incrementa versão patch (`1.0.x`)
- `feat!` ou `BREAKING CHANGE` → incrementa versão major (`x.0.0`)
- Demais tipos (`chore`, `docs`, `refactor`, `test`, `style`) → não geram release

---

## Testes

### Unitários

Cada regra de senha deve ter seus próprios testes isolados, cobrindo casos válidos e inválidos. A engine deve ser testada verificando o comportamento conjunto das regras. A facade deve ser testada mockando as dependências externas (engine e serviço de API).

### E2E

Os testes E2E devem usar Page Objects para abstrair os seletores da página, mantendo os testes legíveis e fáceis de manter. Devem cobrir o fluxo completo: estado inicial, validações de campo, comportamento do checklist, submissão com sucesso, erros HTTP e de rede.