import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';
import { StringValue } from 'ms';

export const createJwtConfig = (
  configService: ConfigService,
): JwtModuleOptions => ({
  secret: configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
  signOptions: {
    expiresIn: configService.getOrThrow<StringValue>(
      'JWT_ACCESS_EXPIRES_IN',
    ),
  },
});