import { useContext } from 'react';
import { AuthContext } from './context';

/**
 * @hook useAuth
 * @summary Custom hook to access authentication context
 * @domain core
 * @type context-hook
 * @category authentication
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
