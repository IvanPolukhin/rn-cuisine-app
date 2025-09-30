import axios from 'axios';
import { API_BASE_URL } from '../../../../../config/constants';

export interface LoginParams {
  email: string;
  password: string;
}

export async function login({ email, password }: LoginParams) {
  const res = await axios.post(
    `${API_BASE_URL}/login`,
    { email, password },
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  return res.data;
}
