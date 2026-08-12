import loadMainPage from './main.js';
document.querySelector('#home').addEventListener('click', () => {loadMainPage();});
document.querySelector('#blogsLink').addEventListener('click', () => {loadMainPage('users');});
document.querySelector('#aboutUsLink').addEventListener('click', () => {loadMainPage('aboutUs');});
document.querySelector('#contactUs').addEventListener('click', () => {loadMainPage('contactUs');});