import { EnvironmentEnum } from '~/enums/EnvironmentEnum';

export function getCurrentEnvironment(currentDomain: string): EnvironmentEnum {
  switch (currentDomain) {
    case 'fjob-kyujin.com':
      return EnvironmentEnum.PRODUCTION;
    case 'localhost':
      return EnvironmentEnum.LOCAL;
    default:
      return EnvironmentEnum.PREVIEW;
  }
}