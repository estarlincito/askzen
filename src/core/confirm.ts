import { ask, type AskOptions } from './ask.js';

/**
 * Prompts the user for a yes/no confirmation
 * @param message - Prompt message (default: 'Are you sure? (y/n): ')
 * @param options - Configuration options (excluding validate)
 * @returns True for 'y'/'yes', false for 'n'/'no'
 * @example
 * ```typescript
 * const confirmed = await askConfirm('Delete file? (y/n): ', { defaultValue: 'n' });
 * console.log(confirmed); // true if user enters 'y' or 'yes', false otherwise
 * ```
 */
export const askConfirm = async (
  message: string = 'Are you sure? (y/n): ',
  options: Omit<AskOptions, 'validate'> = {},
) => {
  const answer = await ask(message, {
    ...options,
    validate: (input: string) => {
      const normalized = input.trim().toLowerCase();
      if (['y', 'yes', 'n', 'no'].includes(normalized)) {
        return true;
      }
      return 'Please answer with y/yes or n/no';
    },
  });

  return ['y', 'yes'].includes(answer.trim().toLowerCase());
};
