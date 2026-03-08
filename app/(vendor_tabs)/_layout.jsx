import { Tabs } from "expo-router"
import { useColorScheme } from "react-native"
import {Colors} from "../../constants/Colors"
import {Ionicons} from '@expo/vector-icons'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Feather from '@expo/vector-icons/Feather';


const DashboardLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light; 

  return (
    <Tabs
     screenOptions={{ headerShown: true, tabBarStyle: {
      backgroundColor: theme.navBackground,
      paddingTop: 10,
      height: 90,
     },
     tabBarActiveTintColor: theme.iconColorFocused,
      tabBarInactiveTintColor: theme.iconColor
    }}>
      <Tabs.Screen name="Dashboard" options={{ title: 'Home', tabBarIcon:({focused}) => (
        <MaterialCommunityIcons name={focused ? 'home' : 'home-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
      ) }} />

      <Tabs.Screen name="Requests" options={{ title: 'Requests', tabBarIcon:({focused}) => (
        <MaterialCommunityIcons name={focused ? 'file-document' : 'file-document-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
      ) }} />

      <Tabs.Screen name="Inventory" options={{ title: 'Inventory', tabBarIcon:({focused}) => (
        <MaterialCommunityIcons name={focused ? 'tooltip-plus' : 'tooltip-plus-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
        // <Ionicons name={focused ? 'add' : 'add-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
      ) }} />


      <Tabs.Screen name="Inbox" options={{ title: 'Inbox', tabBarIcon:({focused}) => (
        <Ionicons name={focused ? 'mail' : 'mail-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
      ) }} />

      <Tabs.Screen name="Profile" options={{ title: 'Profile', tabBarIcon:({focused}) => (
        <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={focused ? theme.iconColorFocused : theme.iconColor} />
      ) }} />


    </Tabs> 
  )
}

export default DashboardLayout
