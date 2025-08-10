import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { MemberRolesModule } from '../member-roles/member-roles.module';
import { ProjectsRepo } from './projects.repo';

@Module({
  imports: [MemberRolesModule],
  providers: [ProjectsService, ProjectsRepo],
  controllers: [ProjectsController],
})
export class ProjectsModule {}
