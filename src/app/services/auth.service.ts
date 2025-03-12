import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, User } from '@angular/fire/auth';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenSubject = new BehaviorSubject<string | null>(this.getToken());
  token$ = this.tokenSubject.asObservable();

  constructor(private auth: Auth) {
  }

  async register(email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    const token = await userCredential.user.getIdToken();
    this.storeToken(token);
    return userCredential;
  }

  async forgotPassword(email: string) {
    return sendPasswordResetEmail(this.auth, email);
  }

  async logout() {
    await this.auth.signOut();
    this.clearToken();
    location.reload();
  }

  async login(email: string, password: string) {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    const token = await userCredential.user.getIdToken();
    this.storeToken(token);
  }

  private storeToken(token: string) {
    localStorage.setItem('authToken', token);
    this.tokenSubject.next(token);
  }

  private clearToken() {
    localStorage.removeItem('authToken');
    this.tokenSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  getUser(): Promise<User | null> {
    return new Promise(resolve => {
      onAuthStateChanged(this.auth, user => {
        resolve(user);
      });
    })
  }

  isTokenValid(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1])); // Decode JWT
      const expiration = payload.exp * 1000; // Convert to milliseconds
      return expiration > Date.now(); // Check if token is still valid
    } catch (error) {
      return false;
    }
  }

}
