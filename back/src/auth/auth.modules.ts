import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync({
      useFactory: () => {
        if (!process.env.ACCESSSECRET) throw new Error('Missing env: ACCESSSECRET');
        if (!process.env.REFRESHSECRET) throw new Error('Missing env: REFRESHSECRET');
        return { global: true };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
