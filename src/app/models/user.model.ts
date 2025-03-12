export interface UserDetails {
  id?: string;
  fullName: string;
  email: string;
  isAdmin?: boolean;
}

export const userCollection='users';
