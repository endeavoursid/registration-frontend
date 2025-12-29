import { login, logout, me, register } from './controllers/authController.js';
import { getMe } from './controllers/userController.js';
import { authenticate } from './middleware/verifyJwt.js';
import { saveRegistration, getRegistrations, getRegistrationDetails } 
  from './controllers/registrationController.js';
  import { getEvent } from "./controllers/eventsController.js";

// wrap protected routes
const protect = (handler) => async (req, res) => {
  const ok = await authenticate(req, res);
  if (!ok) return; // authenticate already sent response on fail
  return handler(req, res);
};


export const routes = [
  { method: 'POST', path: '/api/auth/login', handler: login },
  { method: 'POST', path: '/api/auth/logout', handler: logout },
  { method: 'GET',  path: '/api/auth/me', handler: protect(me) },
   { method: 'POST', path: '/api/registration', handler: saveRegistration },
  { method: 'GET', path: '/api/registrations', handler: getRegistrations },
  { method: 'POST', path: '/api/auth/register', handler: register },

  // protected user endpoint
  { method: 'GET',  path: '/api/users/me', handler: protect(getMe) },
 { method: 'GET', path: '/api/event', handler: getEvent },
];
