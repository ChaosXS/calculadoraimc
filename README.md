# Calculadora de IMC com React

![React](https://img.shields.io/badge/React-7C3AED?style=for-the-badge&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-7C3AED?style=for-the-badge&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-7C3AED?style=for-the-badge&logo=javascript&logoColor=white)


Projeto de estudo de formulários controlados, estado de componentes e lógica condicional usando React. A interface recebe valores numéricos, faz um cálculo e apresenta o resultado na tela.

## Tecnologias
React, JavaScript, Vite e ESLint.

## Executar localmente
```bash
git clone https://github.com/ChaosXS/calculadoraimc.git
cd calculadoraimc/calculadora-imc
npm install
npm run dev
```
Abra o endereço exibido pelo Vite. Use `npm run build` para gerar o build ou `npm run lint` para verificar o código.

## Estrutura
- `calculadora-imc/src/App.jsx`: formulário e lógica do componente.
- `calculadora-imc/package.json`: dependências e scripts.

Demonstração exclusivamente educacional de programação, não destinada a diagnóstico ou orientação de saúde. As entradas positivas e a rejeição de valores inválidos foram testadas; o exercício não é indicado para uso clínico.

## Validação
A aplicação principal valida valores finitos positivos de altura e peso e rejeita divisão por zero. No diretório calculadora-imc, rode npm ci, npm run test, npm run lint e npm run build. A fórmula é uma demonstração matemática de programação, sem diagnóstico ou recomendações de saúde.

## Revisão local — 22/12/2026
Instalação limpa, testes de cálculo, lint, build e execução em navegador passaram.
