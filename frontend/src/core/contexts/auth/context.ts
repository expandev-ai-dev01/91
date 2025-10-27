import { createContext } from 'react';
import type { AuthContextValue } from './types';

/**
 * @context AuthContext
 * @summary React context for authentication state management
 * @domain core
 * @type context
 * @category authentication
 */
export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
