export interface Classroom {
  id: string;
  name: string;
  enabled: boolean;
}

export interface StudentInfo extends Classroom {
  username: string | null;
  revision: number;
  aiEnabled: boolean;
  completed: number;
  topics: number;
  lastDate: string | null;
  live: boolean;
  reviews: number;
  due: number;
}

export const usernamePattern = /^[a-z0-9][a-z0-9._-]{2,31}$/i;
export const minPassword = 12;
export const maxPassword = 128;
export const maxName = 32;

export function validName(value: string) {
  return value.trim().length > 0 && value.length <= maxName && !/[\p{Cc}\p{Bidi_Control}]/u.test(value);
}

export function validPassword(value: string) {
  return value === value.trim() && value.length >= minPassword && value.length <= maxPassword && !/\p{Cc}/u.test(value);
}
