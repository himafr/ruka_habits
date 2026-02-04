import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Index from '../Screens';
import streaksScreen from '../Screens/streaks';
import addHabitScreen from '../Screens/add-habit';
import { addIcon, homeIcon, streakIcon } from "../ui/icons";

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
    
      screenOptions={{
headerShown:false
      }}
    >
      <Stack.Screen
        name="index"
        component={TabsNavigator}
        
      />      
    </Stack.Navigator>
  );
}




import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


const Tab = createBottomTabNavigator();

  function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f5f5f5',
        },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        tabBarStyle: {
          backgroundColor: '#f5f5f5',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="Home"
        component={Index}
        options={{
          title: "Today's habits",
          tabBarIcon: homeIcon
        }}
      />

      <Tab.Screen
        name="Streaks"
        component={streaksScreen}
        options={{
          title: 'Streaks',
          tabBarIcon:streakIcon,
        }}
      />

      <Tab.Screen
        name="AddHabit"
        component={addHabitScreen}
        options={{
          title: 'Add Habit',
          tabBarIcon: addIcon
        }}
      />
    </Tab.Navigator>
  );
}
