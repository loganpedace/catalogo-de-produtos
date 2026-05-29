# Catalogo de Produtos

Aplicacao front-end desenvolvida com React para exibir e gerenciar um catalogo de produtos.

## Tecnologias

- React
- Vite
- SASS
- CrudCrud (API REST)

## Funcionalidades

- Listagem dinamica de produtos
- Cadastro de produtos com nome, preco, descricao e imagem
- Remocao de produtos
- Simulacao de carregamento com useEffect
- Integracao com API REST (CrudCrud)

## Estrutura

```
src/
├── components/
│   ├── ProdutoCard.jsx
│   └── ProdutoForm.jsx
├── pages/
│   └── Catalogo.jsx
├── styles/
│   ├── index.scss
│   ├── ProdutoCard.scss
│   ├── ProdutoForm.scss
│   └── Catalogo.scss
├── App.jsx
└── main.jsx
```

## Como rodar

```cmd
cd catalogo-produtos
npm install
npm run dev
```

## Como buildar

```cmd
cd catalogo-produtos
npm run build
```

## Observacao

O projeto utiliza a API REST do CrudCrud para persistencia dos dados.
O token da API expira a cada 24 horas. Para continuar usando, acesse
https://crudcrud.com, copie o novo token e atualize a constante API
nos arquivos Catalogo.jsx e ProdutoForm.jsx.
