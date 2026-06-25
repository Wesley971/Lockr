import {
  Body,
  ConflictException,
  Controller,
  Get,
  Post,
  PreconditionFailedException,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { JsonWebTokenError } from 'jsonwebtoken';
import { AuthService } from './auth.service';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { IResponse } from 'src/utils/interfaces/response.interface';
import { User } from 'prisma/generated/prisma/client';
import { LoginUserDto } from './dto/login.dto';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('signup')
  async signup(@Body() signupData: CreateUserDto): Promise<IResponse<Omit<User, 'password'>>> {
    if (await this.userService.countByEmail(signupData.email)) {
      throw new ConflictException('Email déja utilisé');
    }

    signupData.password = await this.authService.hash(signupData.password);

    const newUser = await this.userService.create(signupData);

    return {
      data: newUser,
      dataType: 'User',
      timeStamp: new Date(),
    };
  }
  @Post('signin')
  async signin(
    @Body() loginData: LoginUserDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<IResponse<{ accessToken: string; user: Omit<User, 'password' | 'refreshToken'> }>> {
    const user = await this.userService.findByEmail(loginData.email);
    if (!user) {
      throw new PreconditionFailedException('Email ou mot de passe incorrect');
    }
    const isPasswordValid = await this.authService.compare(loginData.password, user.password);
    if (!isPasswordValid) {
      throw new PreconditionFailedException('Email ou mot de passe incorrect');
    }
    const tokens = await this.authService.createTokens(user.id);
    this.authService.setCookie('refreshToken', tokens.refreshToken, response);

    const { password: _password, refreshToken: _refreshToken, ...safeUser } = user;

    return {
      data: { accessToken: tokens.accessToken, user: safeUser },
      dataType: 'Auth',
      timeStamp: new Date(),
    };
  }
  @Get('refresh')
  async refreshToken(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<IResponse<{ accessToken: string; user: Omit<User, 'password' | 'refreshToken'> }>> {
    const refresh_token = request.cookies.refreshToken;
    if (!refresh_token) {
      throw new UnauthorizedException();
    }
    let decodedToken;
    // Vérifier la validité du token
    try {
      decodedToken = await this.authService.verifyRefreshToken(refresh_token);
    } catch {
      throw new UnauthorizedException();
    }
    // Créer de nouveaux tokens et mettre à jour le cookie
    const newTokens = await this.authService.createTokens(decodedToken.sub);
    this.authService.setCookie('refreshToken', newTokens.refreshToken, response);

    const user = await this.userService.findOne(decodedToken.sub);
    if (!user) throw new UnauthorizedException();

    return {
      data: { accessToken: newTokens.accessToken, user },
      dataType: 'Auth',
      timeStamp: new Date(),
    };
  }
  @Post('logout')
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<IResponse<null>> {
    const refreshToken = request.cookies.refreshToken;

    if (refreshToken) {
      try {
        const payload = await this.authService.verifyRefreshToken(refreshToken);
        await this.userService.updateRefreshToken(payload.sub, null);
      } catch (error) {
        if (!(error instanceof JsonWebTokenError)) {
          throw error;
        }
      }
    }

    this.authService.clearCookie('refreshToken', response);

    return {
      data: null,
      dataType: 'Auth',
      timeStamp: new Date(),
    };
  }
}
