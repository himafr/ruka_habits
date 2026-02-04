import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreen from '../Screens/auth';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={AuthScreen} />
    </Stack.Navigator>
  );
}
