# TechNova

Este é meu primeiro projeto desenvolvido com React. Criei a página da TechNova como exercício acadêmico, para praticar os conceitos que estou aprendendo e conhecer melhor o desenvolvimento de interfaces com essa tecnologia.

O projeto apresenta uma página institucional fictícia de uma empresa de tecnologia, com seções de apresentação, serviços, depoimentos e contato. É um projeto de estudo e não representa um serviço comercial.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- React Icons

## Como executar

Você precisa ter o [Node.js](https://nodejs.org/) instalado na versão 20.19+ ou 22.12+. O Vite e o Oxlint usados neste projeto exigem uma dessas versões modernas do Node.js.

1. Clone este repositório:

   ```bash
   git clone https://github.com/JoabCoelh0/TechNova.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd TechNova
   ```

3. Instale as dependências:

   ```bash
   npm ci
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço exibido no terminal.

## Scripts disponíveis

- `npm run dev` — inicia o servidor local de desenvolvimento.
- `npm run build` — gera a versão de produção na pasta `dist`.
- `npm run preview` — permite visualizar localmente a versão gerada.
- `npm run lint` — executa o Oxlint para verificar o código.

## Estrutura do projeto

```text
src/
├── components/   # Componentes reutilizáveis, como botões e navegação
├── data/         # Dados usados nas seções
├── pages/        # Seções que compõem a página principal
├── style/        # Folhas de estilo das seções e componentes
├── App.jsx       # Componente principal da aplicação
└── main.jsx      # Ponto de entrada do React
public/           # Imagens, ícones e outros arquivos estáticos
```

## Observação

As informações e os dados apresentados na página são exemplos usados para fins de estudo. O projeto não possui integração com um serviço de backend.
