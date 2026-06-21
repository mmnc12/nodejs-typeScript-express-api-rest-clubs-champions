# ⚽ Champions League API

Uma API REST desenvolvida com **Node.js**, **TypeScript** e **Express** para gerenciamento de jogadores e consulta de clubes da UEFA Champions League.

## 🚀 Tecnologias Utilizadas

* Node.js
* TypeScript
* Express
* tsx
* CORS
* File System (JSON como fonte de dados)

---

## 📂 Estrutura do Projeto

```text
src/
├── controllers/
│   ├── players-controller.ts
│   └── clubs-controller.ts
│
├── repositories/
│   ├── players-repository.ts
│   └── clubs-repository.ts
│
├── services/
│   ├── players-service.ts
│   └── clubs-service.ts
│
├── routes.ts
├── server.ts
└── utils/
```

---


# 📚 Endpoints

## Jogadores

### Listar todos os jogadores

```http
GET /players
```

### Buscar jogador por ID

```http
GET /players/:id
```

#### Exemplo

```http
GET /players/1
```

### Cadastrar jogador

```http
POST /players
```

#### Body

```json
{
  "id": 11,
  "name": "Kylian Mbappé",
  "club": "Real Madrid",
  "nationality": "France"
}
```

### Atualizar jogador

```http
PATCH /players/:id
```

#### Exemplo

```http
PATCH /players/11
```

#### Body

```json
{
  "club": "Real Madrid"
}
```

### Remover jogador

```http
DELETE /players/:id
```

#### Exemplo

```http
DELETE /players/11
```

---

## Clubes

### Listar todos os clubes

```http
GET /clubs
```

#### Exemplo de resposta

```json
[
  {
    "id": 1,
    "name": "Real Madrid"
  },
  {
    "id": 2,
    "name": "Barcelona"
  },
  {
    "id": 3,
    "name": "Manchester City"
  }
]
```

---

## 📄 Respostas HTTP

| Status Code | Descrição                |
| ----------- | ------------------------ |
| 200         | Sucesso                  |
| 201         | Recurso criado           |
| 204         | Nenhum conteúdo          |
| 400         | Requisição inválida      |
| 404         | Recurso não encontrado   |
| 500         | Erro interno do servidor |

---

## 🏆 Funcionalidades

* Listagem de jogadores.
* Busca de jogador por ID.
* Cadastro de novos jogadores.
* Atualização de dados de jogadores.
* Exclusão de jogadores.
* Listagem de clubes da UEFA Champions League.
* API estruturada em camadas (Controller, Service e Repository).
* Desenvolvida com TypeScript para maior segurança de tipos.

---

## 📖 Arquitetura

O projeto segue uma arquitetura em camadas:

```text
Request
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Data Source (JSON)
```

Essa abordagem facilita manutenção, escalabilidade e testes da aplicação.

---

## 📜 Licença

Este projeto foi desenvolvido para fins de estudo e aprendizado sobre Node.js, TypeScript e construção de APIs REST.
