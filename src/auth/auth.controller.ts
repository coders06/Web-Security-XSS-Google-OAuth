import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { AuthService } from './auth.service';
import { GoogleUser } from './strategies/google.strategy';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * GET /auth/google
   * Redirects user to Google OAuth login screen
   */
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  async googleAuth() {
    // Handled automatically by Passport Google strategy redirect
  }

  /**
   * GET /auth/google/callback
   * Google redirects back here with code and Passport validates it
   */
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleAuthCallback(@Req() req: Request) {
    const user = req.user as GoogleUser;
    return this.authService.handleGoogleLogin(user);
  }
}
