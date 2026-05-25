import { NavigationContainer} from "@react-navigation/native"; 
import { createStackNavigator } from "@react-navigation/stack";

import { StyleSheet } from "react-native";

const Stack = createStackNavigator();


import Main from "./screens/Main";
import AddItem from "./screens/AddItem";
import EditItem from "./screens/EditItem";

export default function App() {
  return (
      <NavigationContainer style={styles.container}>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={Main} 
            options={{
              headerStyle: {
                backgroundColor: "#fefefe",
              },
            }}
          />
          <Stack.Screen 
            name="AddItem" 
            component={AddItem} 
          />
          <Stack.Screen 
            name="EditItem"
            component={EditItem}
          />
        </Stack.Navigator>
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});