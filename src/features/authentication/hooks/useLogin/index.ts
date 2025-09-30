import { useCallback } from 'react';
import { useAppDispatch } from '../../../../store';
import { loginThunk } from '../../slice';
import { isValidEmail } from '../../utils/validations';

interface UseLoginArgs {
  email: string;
  password: string;
}

export const useLogin = ({ email, password }: UseLoginArgs) => {
  const dispatch = useAppDispatch();

  const submit = useCallback((): boolean => {
    const validEmail = isValidEmail(email);
    const validPassword = typeof password === 'string' && password.length >= 6;

    if (!validEmail || !validPassword) {
      return false;
    }

    dispatch(loginThunk({ email, password }));
    return true;
  }, [dispatch, email, password]);

  return { submit };
};
