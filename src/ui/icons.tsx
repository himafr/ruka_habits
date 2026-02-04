
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { Text } from "react-native";

export function homeIcon({ color, focused, size }: { color: string; focused: boolean; size: number }) {
  return focused ? (
<MaterialDesignIcons name="calendar" size={30} color={color} />
  ) : (
    <MaterialDesignIcons name="calendar" size={size} color={color} />
  );
}

export function streakIcon({ color, focused, size }: { color: string; focused: boolean; size: number }) {
  return focused ? (
    <MaterialDesignIcons name="fire" size={size} color={color}  />
  ) : (
    <MaterialDesignIcons name="fire" size={size} color={color} />
  );
}

export function addIcon({ color, focused, size }: { color: string; focused: boolean; size: number }) {
  return focused ? (
    <MaterialDesignIcons name="shape-circle-plus" size={size} color={color}  />
  ) : (
    <MaterialDesignIcons name="shape-circle-plus" size={size} color={color}  />
  );
}
