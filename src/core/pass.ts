import { ask, type AskOptions } from './ask.js';

/**
 * Prompts the user for a password with hidden input
 * @param message - Prompt message (default: 'Password: ')
 * @param options - Configuration options (excluding silent)
 * @returns Password entered by the user
 * @example
 * ```typescript
 * const password = await askPassword('Enter your password: ', { required: true });
 * console.log(password); // Hidden input, returned as string
 * ```
 */
export const askPassword = (
  message: string = 'Password: ',
  options: Omit<AskOptions, 'silent'> = {},
) => ask(message, { ...options, silent: true });
