import { Environment } from '~/types';

export function getCurrentEnvironment(currentDomain: string): Environment {
  switch (currentDomain) {
    case 'fjob-kyujin.com':
      return 'production';
    case 'localhost':
      return 'local';
    default:
      return 'preview';
  }
}