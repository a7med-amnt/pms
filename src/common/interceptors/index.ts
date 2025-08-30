import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { TAuthzUser } from '../types';
import { MemberService } from 'src/modules/members/members.service';

@Injectable()
export class GetMemberInterceptor implements NestInterceptor {
  constructor(private readonly membersService: MemberService) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Promise<Observable<any>> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const req = context.switchToHttp().getRequest();
    // get project id & user id
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const userId = (req.user as TAuthzUser).id;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const projectId = req.params.projectId;

    if (!userId || !projectId)
      throw new Error('member middleware: no info found');

    const member = await this.membersService.getMemberByInviteeIdAndProjectId(
      userId,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      projectId,
    );

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    req.member = member;
    return next.handle();
  }
}
