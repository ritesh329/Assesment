import express from 'express';
import {LoginController, SignUpController } from '../Controllers/LoginandSignUp.controller.js';

const Authrouter = express.Router();

Authrouter.post('/signup', SignUpController );
Authrouter.post('/login', LoginController);

export default Authrouter;