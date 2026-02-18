import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';
import { supabase } from '../lib/supabase';

export type User = {
  IdUsuario: number;
  Username: string;
  Email: string;
  PasswordHash: string;
  Activo: boolean;
  FechaCreacion: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  login: async () => false,
  logout: async () => {},
  clearError: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error al cargar usuario:', error);
      }
    };

    loadUser();
  }, []);

  const login = async (
    username: string,
    password: string
  ): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      console.log('Intentando login con:', { username, password }); // Para depuración

      // IMPORTANTE: Usar los nombres reales de la BD (minúsculas)
      const { data, error } = await supabase
        .from('usuarios')              // ← Tabla en minúsculas
        .select('*')
        .eq('username', username)       // ← Columna en minúsculas
        .eq('passwordhash', password)   // ← ¡CORREGIDO! passwordhash (todo minúsculas)
        .eq('activo', true)             // ← Columna en minúsculas
        .single();

      if (error) {
        console.log('Error de Supabase:', error);
        setError('Usuario o contraseña incorrectos');
        return false;
      }

      if (!data) {
        console.log('No se encontraron datos');
        setError('Usuario o contraseña incorrectos');
        return false;
      }

      console.log('Usuario encontrado:', data);
      setUser(data);
      await AsyncStorage.setItem('user', JSON.stringify(data));

      return true;
    } catch (err: any) {
      console.log('Error inesperado:', err);
      setError('Error inesperado: ' + err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Error al hacer logout:', error);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        error,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);