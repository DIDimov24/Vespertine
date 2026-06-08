'use client';

import { useContext } from 'react';
import { AuthModalContext } from '../context/auth-modal-context';

export function useAuthModal() {
  return useContext(AuthModalContext);
}
