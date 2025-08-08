import { SetMetadata } from '@nestjs/common';
import { PublicApiMetaKey } from '../';

export function Public() {
  return SetMetadata(PublicApiMetaKey, true);
}
