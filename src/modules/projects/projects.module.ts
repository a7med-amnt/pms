import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { MemberRolesModule } from '../member-roles/member-roles.module';
import { ProjectsRepo } from './projects.repo';
import { ProjectsPolicy } from './projects.policy';
import { MemberModule } from '../members/members.module';

@Module({
  imports: [MemberRolesModule, MemberModule],
  providers: [ProjectsService, ProjectsRepo, ProjectsPolicy],
  controllers: [ProjectsController],
})
export class ProjectsModule {}
