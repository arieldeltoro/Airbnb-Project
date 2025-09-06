// lib/auth/mock-auth.ts
import { User, LoginCredentials, RegisterData } from './auth-types';

// Base de datos MOCK de usuarios
const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'demo@airbnb.com',
    name: 'Demo User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    role: 'user',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
    walletBalance: 1599
  },
  {
    id: '2',
    email: 'admin@airbnb.com',
    name: 'Admin User',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    role: 'admin',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
    walletBalance: 5000
  }
];

// Simulación de delay de red
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MockAuthService {
  private static readonly STORAGE_KEY = 'airbnb_wallet_user';
  private static readonly TOKEN_KEY = 'airbnb_wallet_token';

  // Simular login
  static async login(credentials: LoginCredentials): Promise<User> {
    await delay(1000); // Simular latencia de red

    const user = MOCK_USERS.find(u => u.email === credentials.email);
    
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    // Validación simple de contraseña (en producción sería hash)
    const validPasswords: Record<string, string> = {
      'demo@airbnb.com': 'demo123',
      'admin@airbnb.com': 'admin123'
    };

    if (validPasswords[credentials.email] !== credentials.password) {
      throw new Error('Contraseña incorrecta');
    }

    // Generar token mock
    const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 24 * 60 * 60 * 1000 }));
    
    // Guardar en localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      localStorage.setItem(this.TOKEN_KEY, token);
    }

    return user;
  }

  // Simular registro
  static async register(data: RegisterData): Promise<User> {
    await delay(1500); // Simular latencia de red

    // Validaciones
    if (data.password !== data.confirmPassword) {
      throw new Error('Las contraseñas no coinciden');
    }

    if (data.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    const existingUser = MOCK_USERS.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('El email ya está registrado');
    }

    // Crear nuevo usuario
    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      role: 'user',
      isVerified: false,
      createdAt: new Date().toISOString(),
      walletBalance: 0
    };

    // Agregar a la base de datos mock (solo en memoria)
    MOCK_USERS.push(newUser);

    // Generar token
    const token = btoa(JSON.stringify({ userId: newUser.id, exp: Date.now() + 24 * 60 * 60 * 1000 }));
    
    // Guardar en localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newUser));
      localStorage.setItem(this.TOKEN_KEY, token);
    }

    return newUser;
  }

  // Obtener usuario actual desde localStorage
  static getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const userData = localStorage.getItem(this.STORAGE_KEY);
      const token = localStorage.getItem(this.TOKEN_KEY);

      if (!userData || !token) return null;

      // Verificar si el token ha expirado
      const tokenData = JSON.parse(atob(token));
      if (Date.now() > tokenData.exp) {
        this.logout();
        return null;
      }

      return JSON.parse(userData);
    } catch {
      return null;
    }
  }

  // Cerrar sesión
  static logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.TOKEN_KEY);
    }
  }

  // Simular recuperación de contraseña
  static async forgotPassword(email: string): Promise<void> {
    await delay(800);

    const user = MOCK_USERS.find(u => u.email === email);
    if (!user) {
      throw new Error('No se encontró un usuario con ese email');
    }

    // En un sistema real, aquí se enviaría un email
    console.log(`📧 Email de recuperación enviado a: ${email}`);
    
    // Simular éxito
    return Promise.resolve();
  }

  // Verificar si el token es válido
  static isTokenValid(): boolean {
    if (typeof window === 'undefined') return false;
    
    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      if (!token) return false;

      const tokenData = JSON.parse(atob(token));
      return Date.now() < tokenData.exp;
    } catch {
      return false;
    }
  }
}
