import { log } from 'lumilog';

import { handleError } from '@/utils/error.js';

import { prompt } from './prompt.js';

/**
 * Options for configuring the `ask` function
 * @interface AskOptions
 */
interface AskOptions {
  silent?: boolean;
  required?: boolean;
  defaultValue?: string;
  validate?: (input: string) => string | boolean | Promise<string | boolean>;
  maxAttempts?: number;
}

/**
 * Prompts the user for input with optional validation and configuration
 * @param message - Prompt message (default: '> ')
 * @param options - Configuration options
 * @returns User input or default value
 * @throws Error if input is required but missing, or validation fails after max attempts
 * @example
 * ```typescript
 * const name = await ask('Enter your name: ', { required: true });
 * console.log(name); // User-entered name or throws if empty
 *
 * const age = await ask('Enter your age: ', {
 *   validate: (input) => Number(input) >= 18 || 'Must be 18 or older',
 *   maxAttempts: 3,
 * });
 * ```
 */
export const ask = async (
  message: string = '> ',
  options: AskOptions = {},
): Promise<string> => {
  const {
    silent = false,
    required = false,
    defaultValue = '',
    validate,
    maxAttempts = Infinity,
  } = options;

  let input = await prompt(message, silent);

  if (input.length === 0) {
    if (required && !defaultValue) {
      throw handleError('This field is required. Please enter a value.');
    }
    input = defaultValue;
  }

  if (!validate) {
    return input;
  }

  const validateRecursively = async (attempt: number): Promise<string> => {
    const validationResult = await validate(input);

    if (validationResult === true) {
      return input;
    }

    if (attempt >= maxAttempts) {
      throw handleError(
        typeof validationResult === 'string'
          ? `Validation failed: ${validationResult}`
          : 'Maximum attempts reached. Validation failed.',
      );
    }

    log(
      typeof validationResult === 'string'
        ? validationResult
        : 'Invalid input. Please try again.',
    );

    input = await prompt(message, silent);
    return validateRecursively(attempt + 1);
  };
  const result = await validateRecursively(1);

  return result;
};

export type { AskOptions };
