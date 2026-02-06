// represents a registered user
export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // in real app this would be hashed
}

// for login/register forms
export interface AuthCredentials {
  email: string;
  password: string;
  name?: string; // only for register
}
