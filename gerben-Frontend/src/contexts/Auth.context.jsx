import {
  createContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import useSWRMutation from 'swr/mutation';
import * as api from '../api';
import useSWR from 'swr';

export const JWT_TOKEN_KEY = 'jwtToken';
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(JWT_TOKEN_KEY));

  const {
    data: user, loading: userLoading, error: userError,
  } = useSWR(token ? 'users/me' : null, api.getById);

  const {
    isMutating: loginLoading,
    error: loginError,
    trigger: doLogin,
  } = useSWRMutation('sessions', api.post);

  const { 
    data: userRoles = [],
    isLoading: rolesLoading,
    error: rolesError,
  } = useSWR(token ? 'users/me/roles' : null, api.getById);

  const roles = useMemo(() => {
    return userRoles?.roles ? JSON.parse(userRoles.roles) : [];
  }, [userRoles]);

  const {
    isMutating: registerLoading,
    error: registerError,
    trigger: doRegister,
  } = useSWRMutation('users', api.post);

  const setSession = useCallback(
    (token) => {
      setToken(token);
      localStorage.setItem(JWT_TOKEN_KEY, token);
    },
    [],
  );

  const loginWithGoogle = useCallback(
    async (idToken, profile) => {
      try {
        const { token } = await api.post('sessions/google', { arg: { idToken, profile } });
        setSession(token);
        return { ok: true };
      } catch (e) {
        // Axios error shape: e.response?.status
        const status = e?.response?.status;
        if (status === 409) {
          const requiredFields = e?.response?.data?.details?.requiredFields ?? [];
          return { ok: false, needsProfile: true, requiredFields };
        }
        console.error(e);
        const message = e?.response?.data?.message || e?.message || 'Google login failed';
        return { ok: false, error: message };
      }
    },
    [setSession],
  );

  const isAdmin = useMemo(() => {
    return roles.includes('admin');
  }, [roles]);
  const isSeller = useMemo(() => {
    return roles.includes('seller');
  }, [roles]);

  const login = useCallback(
    async (email, password) => {
      try {
        const { token } = await doLogin({
          email,
          password,
        });

        setSession(token);

        localStorage.setItem(JWT_TOKEN_KEY, token);

        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doLogin, setSession],
  );

  const register = useCallback(
    async (data) => {
      try {
        const { token } = await doRegister(data);
        setSession(token);
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doRegister, setSession],
  );
  
  const logout = useCallback(() => {
    setToken(null);

    localStorage.removeItem(JWT_TOKEN_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      error: loginError || userError || registerError || rolesError,
      loading: loginLoading || userLoading || registerLoading || rolesLoading,
      isAuthed: Boolean(token),
      ready: !userLoading && !rolesLoading,
      login,
      logout,
      register,
      isAdmin,
      isSeller,
      loginWithGoogle,
    }),
    [token, user, loginError, loginLoading, userError, userLoading, registerError,
      registerLoading, rolesError, rolesLoading, login, logout, register, isAdmin, isSeller, loginWithGoogle],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
