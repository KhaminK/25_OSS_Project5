import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import store from './Redux/store';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);


let currentStatus = localStorage.getItem("hasVisited");
if (!currentStatus) {
  localStorage.setItem("hasVisited", true);
  alert("Welcome to Hamin's page");
}

console.log(window.location.pathname);