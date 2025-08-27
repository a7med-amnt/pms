import { Module, ValidationPipe } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '../prisma/prisma.module';
import { APP_PIPE } from '@nestjs/core';
import { UsersModule } from '../users/users.module';
import * as path from 'path';
import { AcceptLanguageResolver, I18nModule } from 'nestjs-i18n';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '../auth/auth.module';
import { MemberModule } from '../members/members.module';
import { MemberRolesModule } from '../member-roles/member-roles.module';
import { ProjectsModule } from '../projects/projects.module';
import { UserRolesModule } from '../user-roles/user-roles.module';
import { InviteStatesModule } from '../invite-states/invite-states.module';
import { TaskStatesModule } from '../task-states/task-states.module';
import { InvitesModule } from '../invites/invites.module';
import { TasksModule } from '../tasks/tasks.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    I18nModule.forRoot({
      fallbackLanguage: 'en',
      loaderOptions: {
        path: path.join(__dirname, '/../../i18n/'),
        watch: true,
      },
      resolvers: [AcceptLanguageResolver],
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    MemberModule,
    MemberRolesModule,
    ProjectsModule,
    UserRolesModule,
    InviteStatesModule,
    TaskStatesModule,
    InvitesModule,
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_PIPE, useClass: ValidationPipe }],
})
export class AppModule {}
