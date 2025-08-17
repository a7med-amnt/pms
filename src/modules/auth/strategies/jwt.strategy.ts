import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { User } from 'src/modules/users/types/entities';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_ACCESS_TOKEN || '',
      ignoreExpiration: false,
    });
  }
  validate(payload: {
    sub: string;
    role: { value: User<true>['role']['value'] };
  }): {
    id: User['id'];
    role: { value: User<true>['role']['value'] };
  } {
    return {
      id: payload.sub,
      role: { value: payload.role.value },
    };
  }
}
