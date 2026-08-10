import passport from 'passport';
import { googleStrategy } from '../infrastructure/auth/google.strategy';
import { env } from './env';

export const configurePassport = (): void => {
  // Only configure Google strategy if credentials are provided
  if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) {
    passport.use(googleStrategy);
  }

  // We don't use sessions — JWT only
  passport.serializeUser((user: any, done) => {
    done(null, user);
  });

  passport.deserializeUser((user: any, done) => {
    done(null, user);
  });
};
