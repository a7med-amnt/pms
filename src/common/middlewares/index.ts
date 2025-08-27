import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { MemberService } from 'src/modules/members/members.service';
import { TAuthzUser } from '../types';

@Injectable()
export class GetMemberMiddleware implements NestMiddleware {
  constructor(private readonly membersService: MemberService) {}

  async use(req: any, res: Response, next: NextFunction) {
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
    next();
  }
}
