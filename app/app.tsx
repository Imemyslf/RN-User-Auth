import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { useContext, useEffect, useState } from "react";

import IconButton from "./components/ui/IconButton";
import LoadingOverlay from "./components/ui/LoadingOverlay";
import { Colors } from "./constants/styles";
import {
  RootStackAuthenticatedScreen,
  RootStackAuthScreen,
} from "./navigation/navigation";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import { AuthContext, AuthContextProvider } from "./store/auth-context";

const Stack = createNativeStackNavigator<RootStackAuthScreen>();
const AuthStackScreen =
  createNativeStackNavigator<RootStackAuthenticatedScreen>();

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

function AuthenticatedStack() {
  const authCtx = useContext(AuthContext);
  return (
    <AuthStackScreen.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <AuthStackScreen.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{
          headerRight: ({ tintColor }) => (
            <IconButton
              icon="exit"
              color={tintColor}
              size={24}
              onPress={authCtx.logout}
            />
          ),
        }}
      />
    </AuthStackScreen.Navigator>
  );
}

function Navigation() {
  const authCTx = useContext(AuthContext);
  return (
    <NavigationContainer>
      {!authCTx.isAuthenticated && <AuthStack />}
      {authCTx.isAuthenticated && <AuthenticatedStack />}
    </NavigationContainer>
  );
}

const RootScreen = () => {
  const authCtx = useContext(AuthContext);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    const getToken = async () => {
      setIsFetching(true);
      const storedToken = await AsyncStorage.getItem("token");

      if (storedToken) {
        authCtx.authenticate(storedToken);
      }
      setIsFetching(false);
    };

    getToken();
  }, []);

  if (isFetching) {
    return <LoadingOverlay message="Loading App...." />;
  }
  return <Navigation />;
};

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AuthContextProvider>
        <RootScreen />
      </AuthContextProvider>
    </>
  );
}
