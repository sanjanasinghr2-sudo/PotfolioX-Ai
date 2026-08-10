import { Strategy as GoogleStrategy, Profile } from 'passport-google-oauth20';
import { env } from '../../config/env';
import User from '../../domain/models/User';
import { AuthProvider, UserRole } from '../../constants';
import { logger } from '../logger';

export const googleStrategy = new GoogleStrategy(
  {
    clientID: env.GOOGLE_CLIENT_ID,
    clientSecret: env.GOOGLE_CLIENT_SECRET,
    callbackURL: env.GOOGLE_CALLBACK_URL,
    scope: ['profile', 'email'],
  },
  async (
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: (error: any, user?: any) => void,
  ) => {
    try {
      const email = profile.emails?.[0]?.value;

      if (!email) {
        return done(new Error('No email found in Google profile'), undefined);
      }

      // Check if user already exists with this Google ID
      let user = await User.findOne({ googleId: profile.id });

      if (user) {
        // Update last login
        user.lastLogin = new Date();
        await user.save();
        return done(null, user);
      }

      // Check if user exists with same email (local account)
      user = await User.findOne({ email: email.toLowerCase() });

      if (user) {
        // Link Google account to existing user
        user.googleId = profile.id;
        user.provider = AuthProvider.GOOGLE;
        user.isEmailVerified = true;
        if (!user.avatar && profile.photos?.[0]?.value) {
          user.avatar = profile.photos[0].value;
        }
        user.lastLogin = new Date();
        await user.save();
        return done(null, user);
      }

      // Create new user
      const username = email.split('@')[0] + '_' + Date.now().toString(36);

      const newUser = await User.create({
        name: profile.displayName,
        username,
        email: email.toLowerCase(),
        provider: AuthProvider.GOOGLE,
        googleId: profile.id,
        avatar: profile.photos?.[0]?.value || '',
        isEmailVerified: true,
        role: UserRole.USER,
      });

      logger.info(`New Google user created: ${email}`);
      return done(null, newUser);
    } catch (error) {
      logger.error('Google OAuth error:', error);
      return done(error, undefined);
    }
  },
);
