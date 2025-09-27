import { ask, type AskOptions } from './ask.js';

/**
 * Prompts the user for a numeric input
 * @param message - Prompt message (default: 'Enter a number: ')
 * @param options - Configuration options (excluding validate)
 * @returns Numeric value entered by the user
 * @example
 * ```typescript
 * const age = await askNumber('Enter your age: ', { required: true });
 * console.log(age); // Numeric value or throws if invalid
 * ```
 */
export const askNumber = async (
  message: string = 'Enter a number: ',
  options: Omit<AskOptions, 'validate'> = {},
) => {
  const answer = await ask(message, {
    ...options,
    validate: (input: string) => {
      const num = Number(input);
      if (isNaN(num)) {
        return 'Please enter a valid number';
      }
      return true;
    },
  });

  return Number(answer);
};
