import { Module } from '@nestjs/common';
import { PoliciesService } from './policies.service';
import { APP_GUARD } from '@nestjs/core';
import { PoliciesGuard } from './policies.guard';

@Module({
  providers: [{ provide: APP_GUARD, useClass: PoliciesGuard }, PoliciesService],
})
export class PoliciesModule {}
