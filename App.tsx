import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import SecondScreen from './screens/SecondScreen';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import MainAppbar from './components/MainAppbar';

const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <PaperProvider>
    <NavigationContainer>
      <Stack.Navigator
          screenOptions={{
            header: (props) => <MainAppbar {...props} />,
          }}
        >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="SecondScreen"
          component={SecondScreen}
        />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
    </PaperProvider>
  );
};
