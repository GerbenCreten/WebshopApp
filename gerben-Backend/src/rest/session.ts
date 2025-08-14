// src/rest/session.ts
import Router from '@koa/router';
import Joi from 'joi';
import validate from '../core/validation';
import * as userService from '../service/users';
import type {
  KoaContext,
  KoaRouter,
  GerbenBackendAppState,
  GerbenBackendAppContext,
} from '../types/koa';
import { authDelay } from '../core/auth';
import type { LoginResponse, LoginRequest } from '../types/users';
import { OAuth2Client } from 'google-auth-library';
import config from 'config';
import { loginWithGoogle } from '../service/users';
import ServiceError from '../core/serviceError';
/**
 * @swagger
 * tags:
 *   name: Sessions
 *   description: User session management
 */

/**
 * @swagger
 * /api/sessions:
 *   post:
 *     summary: Try to login
 *     tags:
 *      - Sessions
 *     requestBody:
 *       description: The credentials of the user to login
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: A JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const login = async (ctx: KoaContext<LoginResponse, void, LoginRequest>) => {
  const { email, password } = ctx.request.body;
  const token = await userService.login(email, password); 

  ctx.status = 200;
  ctx.body = { token };
};
login.validationScheme = {
  body: {
    email: Joi.string().email(),
    password: Joi.string(),
  },
};

const googleClient = new OAuth2Client(config.get<string>('google.clientId'));

/**
 * @swagger
 * /api/sessions/google:
 *   post:
 *     summary: Login with Google ID token
 *     tags:
 *      - Sessions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idToken:
 *                 type: string
 *               profile:
 *                 type: object
 *                 properties:
 *                   name: { type: string }
 *                   huisnummer: { type: integer }
 *                   straat: { type: string }
 *                   postcode: { type: string }
 *                   stad: { type: string }
 *                   land: { type: string }
 *     responses:
 *       200:
 *         description: A JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       409:
 *         description: Additional profile info needed to complete registration
 */
const googleLogin = async (ctx: KoaContext): Promise<void> => {
  const schema = Joi.object({
    idToken: Joi.string().required(),
    profile: Joi.object({
      name: Joi.string().optional(),
      huisnummer: Joi.number().integer().min(0).optional(),
      straat: Joi.string().optional(),
      postcode: Joi.string().optional(),
      stad: Joi.string().optional(),
      land: Joi.string().optional(),
    }).optional(),
  });
  const { error, value } = schema.validate(ctx.request.body);
  if (error) {
    throw ServiceError.badRequest(error.message);
  }
  const ticket = await googleClient.verifyIdToken({
    idToken: value.idToken,
    audience: config.get<string>('google.clientId'),
  });
  const payload = ticket.getPayload();
  if (!payload?.email || payload.email_verified === false) {
    throw ServiceError.unauthorized('Invalid Google token');
  }

  const token = await loginWithGoogle(payload.email, payload.name, value.profile);
  ctx.status = 200;
  ctx.body = { token };
};

export default function installSessionRouter(parent: KoaRouter) {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/sessions',
  });

  router.post('/',authDelay, validate(login.validationScheme), login);
  router.post('/google', googleLogin);

  parent.use(router.routes()).use(router.allowedMethods());
}
