import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { supabase } from '../lib/supabase';

export type User = {
  idusuario: number;
  username: string;
  email: string;
  passwordhash: string;
  activo: boolean;
  fechacreacion: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  changePassword: (username: string, password: string) => Promise<boolean>;
  createUser: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  login: async () => false,
  changePassword: async () => false,
  createUser: async () => false,
  logout: async () => { },
  clearError: () => { },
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

  const changePassword = async (
    username: string,
    password: string
  ): Promise<boolean> => {
    try {
      setLoading(true);
      console.log(`Cambiando contraseña de usuario ${username}`)

      const { data, error } = await supabase
        .from('usuarios')
        .update({ passwordhash: password })
        .eq('username', username)
        .select()
        .single();


      if (error) {
        console.log('Error de Supabase:', error);
        setError('Usuario incorrecto');
        return false;
      }


      if (!data) {
        console.log('No se encontraron datos');
        setError('Usuario incorrecto');
        return false;
      }

      console.log('Usuario encontrado:', data);
      return true;
    }
    catch (err: any) {
      console.log('Error inesperado:', err);
      setError('Error inesperado: ' + err.message);
      return false;
    } finally {
      setLoading(false);

    }

  }

  const createUser = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);

      // Validación básica
      if (!username || !email || !password) {
        setError('Todos los campos son requeridos');
        return false;
      }

      // Verificar si el usuario ya existe
      const { data: existingUser } = await supabase
        .from('usuarios')
        .select('username')
        .eq('username', username)
        .single();

      if (existingUser) {
        setError('El nombre de usuario ya existe');
        return false;
      }

      const { data, error } = await supabase
        .from('usuarios')
        .insert([{
          username,
          email,
          passwordhash: password, // En demo real esto debería ir hasheado
          activo: true
        }])
        .select()
        .single(); // Usa single() si esperas un solo registro

      if (error) throw error;

      return true;
    } catch (err: any) {
      console.log('Error inesperado:', err);
      setError('Error al crear usuario: ' + err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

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
        changePassword,
        createUser,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);