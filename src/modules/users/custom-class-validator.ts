import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'pairPassword', async: false })
export class PairPassword implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments) {
    const o = args.object;

    if (
      ('currentPassword' in o &&
        o.currentPassword !== undefined &&
        'newPassword' in o &&
        o.newPassword !== undefined) ||
      (!('currentPassword' in o) && !('newPassword' in o))
    )
      return true;
    else return false;
  }

  defaultMessage() {
    return 'both current and new password most be provided';
  }
}
