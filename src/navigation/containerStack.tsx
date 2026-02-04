import { NavigationContainer } from '@react-navigation/native';
import AppStack from './appStack';
import AuthStack from './authStack';
import { useAuth } from '../context/AuthContext';

export default function ContainerStack() {
  const {isAuthenticated}=useAuth()
  console.log("first",isAuthenticated)
  return (
    <NavigationContainer>
      {isAuthenticated ? <AppStack /> :<AuthStack />
       } 
    </NavigationContainer>
  );
}
