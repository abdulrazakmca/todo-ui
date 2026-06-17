# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Configure Port
vite.config.js
    server:{
    port: 3000
  }

## Adding Bootstrap css library or Tailwind
npm install bootstrap --save

## Code Extension Snippet
Search under snippet ES7 React/Redux/GraphQL/React-Native

## Header Component
Search BootStrap 5 Navbar and get Navbar component in Header.jsx

# Development Steps
Install react-router-dom library using NPM
npm install react-router-dom --save
Configure Routing in App Component
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
Configure Route for ListEmployeeComponent
Test Route for ListEmployeeComponent

## Add Employee Component
Using Cards
Define State variables firstName,lastName,email
onClickEnvent formsubmit