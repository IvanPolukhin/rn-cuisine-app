const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

export const isValidEmail = (email: string): boolean => emailRegex.test(email);

interface ValidateAuthArgs {
  email: string;
  password: string;
}

interface ValidateAuthErrors {
  email?: string;
  password?: string;
}

export const validateAuth = ({
  email,
  password,
}: ValidateAuthArgs): ValidateAuthErrors | undefined => {
  const errors: ValidateAuthErrors = {};

  if (!email) {
    errors.email = 'Required Email';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Invalid email address';
  }

  if (!password) {
    errors.password = 'Required Password';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return Object.keys(errors).length ? errors : undefined;
};
