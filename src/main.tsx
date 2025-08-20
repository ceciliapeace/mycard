import React from 'react';
import ReactDOM from 'react-dom/client';
// import './App.css';
import CardId from './App';
import "./index.css";

const rootElement = document.getElementById("root") as HTMLElement;

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <CardId />
  </React.StrictMode>
);

