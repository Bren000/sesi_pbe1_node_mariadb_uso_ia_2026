# Backend - Usos de Inteligência Artificial

## Descrição

Projeto desenvolvido para registrar como empresas, escolas e pessoas utilizam Inteligência Artificial, identificando suas finalidades, tecnologias utilizadas e possíveis níveis de risco.

O sistema permite cadastrar usuários, realizar login, registrar utilizações de IA e consultar um resumo dos níveis de risco.

## Diagrama de Classes

![Diagrama de Classes](docs/diagramaclasses.png)

## Tecnologias utilizadas

- Node.js
- JavaScript
- Express
- MariaDB / MySQL
- mysql2
- Insomnia ou Postman

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/sesi_pbe1_node_mariadb_uso_ia_2026.git
```

### 2. Entrar na pasta

```bash
cd sesi_pbe1_node_mariadb_uso_ia_2026
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

1. Inicie o MySQL pelo XAMPP.
2. Abra o phpMyAdmin ou MySQL Workbench.
3. Execute o arquivo `db/script.sql`.
4. Confira se o banco `usos_ia` foi criado.

### 5. Iniciar o servidor

```bash
node --watch server.js
```

O servidor será iniciado na porta 3000.



## Prints dos testes

Os prints das requisições realizadas no Insomnia ou Postman estão na pasta `docs/testes`.

### Listagem de usuários

![Teste de listagem de usuários](docs/listar.usuario.png)


## Buscar usuário 
![Buscar usuários](docs/buscar.por.id.png)

### Cadastro de usuário

![Teste de cadastro de usuário](docs/cadastrar.usuario.png)

### Atualizar usuário

![Teste de listagem de usuários](docs/atualizar.usuario.png)


## Excluir registro 
![Excluir usuário](docs/excluir.usuario.png)

## Realizar login
![Login](docs/login.correto.png)

## Listar registros de IA 
![Listar usuários](docs/listar.registros.ia.png)

## Buscar registro de IA 
![Buscar registro](docs/buscar.id.ia.png)

## Cadastrar registro de IA 
![Cadastrar IA](docs/cadastrar.uso.de.ia.png)

## Excluir registro de IA 
![Excluir registro](docs/excluir.uso.de.ia.png)

## Resumo dos níveis de risco 
![Teste de listagem de usuários](docs/consultar.resumo.ia.png)








