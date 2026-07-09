API Tasks

API REST desenvolvida em JavaScript utilizando Node.js e Express para gerenciamento de usuários. 
O projeto permite criar, listar, atualizar e remover usuários (CRUD), 
além de persistir os dados em um arquivo JSON.

____

Tecnologias utilizadas

- JavaScript
- Node.js
- Express

____

Como executar o projeto

1. Instale o Node.js.
2. Clone este repositório.
3. Execute:

npm install

4. Inicie o servidor:

node index.js

____

Endpoints

POST   /users

GET    /users

GET    /users/:id

PUT    /users/:id

DELETE /users/:id

| Método | Rota         | Descrição                |
| ------ | ------------ | ------------------------ |
| GET    | `/users`     | Lista todos os usuários  |
| GET    | `/users/:id` | Busca um usuário pelo ID |
| POST   | `/users`     | Cria um novo usuário     |
| PUT    | `/users/:id` | Atualiza um usuário      |
| DELETE | `/users/:id` | Remove um usuário        |

____

Este projeto foi desenvolvido com o objetivo de praticar os conceitos de APIs REST utilizando Node.js e Express. 
Durante o desenvolvimento, foram aplicadas operações de CRUD, persistência de dados em arquivo JSON e versionamento com Git e GitHub,
buscando consolidar conhecimentos e adquirir experiência prática no desenvolvimento back-end.

____

Aprendizados

Durante o desenvolvimento deste projeto, foram praticados os seguintes conceitos:

- Desenvolvimento de APIs REST com Node.js e Express.
- Implementação das operações CRUD.
- Manipulação de arquivos utilizando o módulo `fs`.
- Manipulação de arrays com métodos como `find`, `findIndex` e `splice`.
- Criação de funções para reutilização e organização do código.
- Persistência de dados em arquivos JSON.
- Versionamento de código com Git e publicação de projetos no GitHub.

____

Próximos passos

- [ ] Substituir o armazenamento em arquivo JSON por um banco de dados SQLite.
- [ ] Melhorar a organização do projeto separando rotas e responsabilidades.
- [ ] Implementar validações mais completas para os dados recebidos.
- [ ] Adicionar tratamento de erros mais robusto.

____

## 🚀 Desafio de Escalabilidade e Performance

Para entender a importância de um banco de dados e métodos assíncronos, siga estes passos:

1. **Popule a base de dados (100.000 registros):**
   ```bash
   npm run seed
   ```
2. **Execute um Teste de Carga (Stress Test):**
   Com a API rodando (`node index.js`), abra outro terminal e execute:
   ```bash
   npm run test:load
   ```
3. **Reflita:** Por que a API demora tanto para responder a 50 requisições simultâneas? Dica: observe o uso do `fs.writeFileSync` (método síncrono que bloqueia o Event Loop). Como um Banco de Dados ou o `fs.promises` resolveria isso?
