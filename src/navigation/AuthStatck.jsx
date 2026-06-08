import {createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "../faetures/auth/screen/LoginScreen"
import RegisterScreen from "../faetures/auth/screen/RegisterScreen"
 
const Stack = createNativeStackNavigator();
 
const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
 
       <Stack.Screen name="Login" component={LoginScreen}/>
 
    </Stack.Navigator>
  )
}
 
export default AuthStack;