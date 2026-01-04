import { Body, Controller, Post, Res } from '@nestjs/common';
import { IAuthController } from './types/interfaces';
import { IResponse, NoPolicies } from 'src/common';
import { AuthService } from './auth.service';
import { I18nService } from 'nestjs-i18n';
import { SigninDto, SignupDto } from './auth.dto';
import { Public } from 'src/common';
import { Response, Request } from 'express';
import { SessionToken } from './sessions.decorator';
import { SessionHttpUtils } from './sessions.utils';
import { SessionsService } from './sessions.service';
import { TSessionDto } from './types/entities';

@Public()
@NoPolicies()
@Controller('auth')
export class AuthController implements IAuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly i18n: I18nService,
    private readonly session: SessionsService,
    private readonly sessionHttpUtils: SessionHttpUtils,
  ) {}

  @Post('signup')
  async signup(@Body() data: SignupDto): Promise<IResponse<null>> {
    await this.auth.signup(data);
    return {
      messsage: this.i18n.t('auth.success.signup'),
      data: null,
    };
  }

  @Post('signin')
  async signin(
    @Body() data: SigninDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<IResponse<TSessionDto>> {
    // check user
    const userId = (await this.auth.signin(data)).id;

    // create session
    const session = await this.session.create(userId);

    // set session token to response
    this.sessionHttpUtils.setSessionToken(session.sessionToken, res);

    return {
      messsage: this.i18n.t('auth.success.signin'),
      data: { accessToken: session.accessToken },
    };
  }

  @Post('signout')
  async signout(
    @SessionToken() sessionToken: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<IResponse<null>> {
    this.sessionHttpUtils.deleteSessionToken(res);
    await this.session.delete(sessionToken);
    return { messsage: this.i18n.t('auth.success.signout'), data: null };
  }

  @Post('refresh')
  async refresh(
    @SessionToken() sessionToken: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<IResponse<TSessionDto>> {
    const newSession = await this.session.refreshSession(sessionToken);
    this.sessionHttpUtils.setSessionToken(newSession.sessionToken, res);
    return {
      messsage: this.i18n.t('auth.success.refresh'),
      data: { accessToken: newSession.accessToken },
    };
  }
}
