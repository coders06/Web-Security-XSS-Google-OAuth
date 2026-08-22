import { Injectable } from '@nestjs/common';
import { GoogleUser } from './strategies/google.strategy';

@Injectable()
export class AuthService {
  handleGoogleLogin(user: GoogleUser) {
    if (!user) {
      return {
        success: false,
        message: 'Google orqali autentifikatsiya muvaffaqiyatsiz bo‘ldi',
      };
    }

    return {
      success: true,
      message: 'Google OAuth orqali muvaffaqiyatli login qilindi',
      user: {
        googleId: user.googleId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }
}
