import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { KeyboardTypeOptions } from "react-native";

export interface SUSProps {
  email: string;
  password: string;
}

export interface AuthContentProps {
  isLogin?: boolean;
  onAuthenticate?: (credentials: { email: string; password: string }) => void;
}

export interface CredentialsInvalidTypes {
  email: boolean;
  password: boolean;
  confirmEmail: boolean;
  confirmPassword: boolean;
}

export interface CredentialsSubmitType {
  email: string;
  password: string;
  confirmEmail: string;
  confirmPassword: string;
}

export interface AuthFormProps {
  isLogin: boolean;
  onSubmit: (credentials: {
    email: string;
    confirmEmail: string;
    password: string;
    confirmPassword: string;
  }) => void;
  credentialsInvalid: {
    email: boolean;
    confirmEmail: boolean;
    password: boolean;
    confirmPassword: boolean;
  };
}

export interface InputProps {
  label: string;
  keyboardType?: KeyboardTypeOptions;
  secure?: boolean;
  onUpdateValue: (value: string) => void;
  value: string;
  isInvalid?: boolean;
}

export interface SharedButtonProps {
  children: string;
  onPress: () => void;
}

export interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  color: string | undefined;
  size: number;
  onPress: () => void;
}

export interface LoadingOverlayProps {
  message: string;
}

export interface authContextType {
  token: string | null;
  isAuthenticated: boolean;
  authenticate: (token: string) => void;
  logout: () => void;
}

export interface AuthContextProviderProps {
  children: ReactNode;
}

export interface ResponseType {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
  registered: boolean;
}
