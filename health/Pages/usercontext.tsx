import React, { ReactNode, createContext, useContext, useState } from 'react';

// Kullanıcı bilgilerini içerecek bir interface tanımlayalım
interface User {
  usertype: number;
  userid: string,
  name: string;
  surname: string;
  email: string;
}

// Context'in değerini içeren interface
interface UserContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

// Context oluşturalım
const UserContext = createContext<UserContextType | undefined>(undefined);

// Context'i kullanmak için bir hook oluşturalım
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser hook must be used within a UserProvider');
  }
  return context;
};

// Kullanıcı bilgilerini sağlayacak olan sağlayıcı bileşeni
export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const contextValue: UserContextType = {
    user,
    login,
    logout,
  };

  return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
};



