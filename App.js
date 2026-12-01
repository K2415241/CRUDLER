import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ModuleListScreen from './src/components/screens/ModuleListScreens';
import ModuleAddScreen from './src/components/screens/ModuleAddScreens';
import ModuleModifyScreen from './src/components/screens/ModuleModifyScreens';
import ModuleViewScreen from './src/components/screens/ModuleViewScreens';

//crudler application

const Stack = createNativeStackNavigator();

export const App = () => {
  //Initialization-------

  //State---------

  //Handler------

  //view-------


  return (
    <NavigationContainer>
      <Stack.Navigator 
      initialRouteName="ModuleListScreen"
      screenOptions={ {
        headerStyle: { backgroundColor: 'black'},
        headerTintColor: 'white',
      }}
      >
      
      <Stack.Screen 
      name="ModuleListScreen"
      component={ModuleListScreen}
      options={{title: 'List modules'}}
      />

      <Stack.Screen
      name="ModuleAddScreen"
      component={ModuleAddScreen}
      options={{title: 'Add module'}}
      />

      <Stack.Screen
      name="ModuleModifyScreen"
      component={ModuleModifyScreen}
      options={{title: 'Modify module'}}
      />

      <Stack.Screen
      name="ModuleViewScreen"
      component={ModuleViewScreen}
      options={{title: 'View module'}}
      />





      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;