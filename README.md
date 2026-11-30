# Login

Página de entrada reescrita como aplicação Angular. O repositório começou com um formulário estático em HTML e CSS, sobre a foto colorida que continua no fundo. Agora há entrada, cadastro e um painel protegido, com validação em português e sem servidor.

Endereço público: [https://login-html-eight.vercel.app](https://login-html-eight.vercel.app). Ele serve o que está na branch `main`.

A prévia deste branch já está na Vercel: [login-html-git-cursor-angular-43a1df-gustavos-projects-56b0330a.vercel.app](https://login-html-git-cursor-angular-43a1df-gustavos-projects-56b0330a.vercel.app). A prévia pode pedir autenticação da Vercel.

## O que dá para fazer

- Entrar com a conta de demonstração ou com uma conta criada na hora.
- Criar uma conta na tela de cadastro.
- Ver mensagens de validação em português do Brasil.
- Mostrar ou ocultar a senha.
- Abrir o painel em `/dashboard` somente com uma sessão ativa. Sem sessão, o guarda de rota devolve para `/login`.

Não existe backend. A senha da conta de demonstração é fictícia e aparece na própria tela. Contas criadas no cadastro ficam apenas na memória da aba: a senha não vai para `localStorage`, `sessionStorage` nem para nenhum servidor. O navegador guarda só o nome e o e-mail da sessão atual. Ao recarregar, essa sessão ainda abre o painel, mas a senha do cadastro já foi descartada — só a conta de demonstração continua disponível para um novo login.

## Capturas de tela

### Entrada

![Tela de entrada com a conta de demonstração](docs/screenshots/login.jpg)

### Validação

![Mensagens de validação em português](docs/screenshots/validacao.jpg)

### Senhas diferentes

![Mensagem quando a confirmação não confere](docs/screenshots/senhas.jpg)

### Cadastro

![Tela de cadastro](docs/screenshots/cadastro.jpg)

### Painel

![Painel protegido depois do login](docs/screenshots/painel.jpg)

### Tela estreita

![Layout em um celular](docs/screenshots/mobile.jpg)

## Stack

- [Angular](https://angular.dev) 22, com componentes standalone e detecção de mudanças sem Zone.js
- Angular Reactive Forms e roteamento, com guarda em `/dashboard`
- [Bootstrap](https://getbootstrap.com/) 5
- TypeScript
- Vitest, pelo `ng test`
- [Vercel](https://vercel.com), como site estático com fallback de SPA

## Como executar

É preciso o Node.js 22.22 ou mais recente.

```bash
npm install
npm start
```

Abra [http://localhost:4200](http://localhost:4200).

```bash
npm test
npm run build
```

O build gera os arquivos em `dist/login-html/browser`.

### Conta de demonstração

| E-mail             | Senha       |
| ------------------ | ----------- |
| `demo@example.com` | `Demo1234!` |

O botão **Preencher conta de demonstração** coloca esses dados no formulário.

## Publicação

O `vercel.json` aponta a saída do Angular e reescreve as rotas da aplicação para `index.html`, para que um acesso direto a `/dashboard` ou `/cadastro` continue funcionando:

- `outputDirectory`: `dist/login-html/browser`
- rewrite: `/(.*)` → `/index.html`

Arquivos estáticos existentes, como o JavaScript e o CSS do build, continuam sendo servidos pelo próprio arquivo. A reescrita só entra quando o caminho não existe no disco.

## Autor

[Gustavo Godoy](https://github.com/Godoy94), desenvolvedor front-end em São Paulo, SP. LinkedIn: [gustavogodoy1994](https://www.linkedin.com/in/gustavogodoy1994/).
