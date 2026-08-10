import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("deLaRosaUser");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Sign up
  const signup = (name, email, password) => {
    const existingUser = localStorage.getItem("deLaRosaAccount");

    if (existingUser) {
      const account = JSON.parse(existingUser);

      if (account.email === email) {
        return {
          success: false,
          message: "An account with this email already exists.",
        };
      }
    }

    const account = {
      name,
      email,
      password,
    };

    localStorage.setItem(
      "deLaRosaAccount",
      JSON.stringify(account)
    );

    return {
      success: true,
      message: "Account created successfully.",
    };
  };

  // Login
  const login = (email, password) => {
    const savedAccount =
      localStorage.getItem("deLaRosaAccount");

    if (!savedAccount) {
      return {
        success: false,
        message: "No account found. Please sign up first.",
      };
    }

    const account = JSON.parse(savedAccount);

    if (
      account.email !== email ||
      account.password !== password
    ) {
      return {
        success: false,
        message: "Incorrect email or password.",
      };
    }

    const loggedInUser = {
      name: account.name,
      email: account.email,
    };

    setUser(loggedInUser);

    localStorage.setItem(
      "deLaRosaUser",
      JSON.stringify(loggedInUser)
    );

    return {
      success: true,
      message: "Login successful.",
    };
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("deLaRosaUser");
  };

  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    );
  }

  return context;
}