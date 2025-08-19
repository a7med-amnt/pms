import { Body, Controller, Post } from '@nestjs/common';
import { IAuthController } from './types/interfaces';
import { IResponse, NoPolicies } from 'src/common';
import { AuthService } from './auth.service';
import { I18nService } from 'nestjs-i18n';
import { SigninDto, SignupDto } from './auth.dto';
import { Public } from 'src/common';

@Public()
@NoPolicies()
@Controller('auth')
export class AuthController implements IAuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly i18n: I18nService,
  ) {}
  @Post('signup')
  async signup(@Body() data: SignupDto): Promise<IResponse<null>> {
    await this.auth.signup(data);
    return {
      messsage: this.i18n.t('user.created'),
      data: null,
    };
  }

  @Post('signin')
  async signin(
    @Body() data: SigninDto,
  ): Promise<IResponse<{ access_token: string }>> {
    return {
      messsage: this.i18n.t('user.signin_success'),
      data: { access_token: await this.auth.signin(data) },
    };
  }
}
