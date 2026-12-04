import axios from 'axios';
import { removeUser } from './userSlice';

export function getUserInfo(user) {
  const data = user?.data || user?.user || user || {};
  const name =
    [data.firstName, data.lastName].filter(Boolean).join(' ') ||
    data.name ||
    data.emailId ||
    'Developer';

  return {
    name,
    email: data.emailId || data.email || '',
    photoUrl: data.photoUrl || '',
    initials: name.trim().slice(0, 2).toUpperCase(),
  };
}

export async function logoutUser(dispatch, navigate) {
  try {
    await axios.post(
      'http://localhost:3000/logout',
      {},
      { withCredentials: true },
    );
  } catch (err) {
    console.error(err);
  } finally {
    dispatch(removeUser());
    navigate('/login');
  }
}
