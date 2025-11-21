import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import MenCategories from './screens/MenCategories';
import WomenCategories from './screens/WomenCategories';
import AboutScreen from './screens/AboutScreen';
import ContactScreen from './screens/ContactScreen';
import CategoryScreen from './screens/CategoryScreen';
import AddProducts from './data/AddProducts';
import AllCategories from "./screens/AllCategories";

// Bottom Tabs
import BottomNavigation from "./navigation/BottomNavigation";

// Cart Context
import { CartProvider } from "./context/CartContext";

// 🌟 Navigation Types
export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  BottomTabs: undefined;

  ProductDetail: { productId: string };
  Category: { categoryName: string };

  MenCategories: undefined;
  WomenCategories: undefined;
  About: undefined;
  Contact: undefined;

  AddProducts: undefined;
  AllCategories: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />

          {/* ⭐ Main Home Tabs */}
          <Stack.Screen name="BottomTabs" component={BottomNavigation} />

          {/* Other Screens */}
          <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="MenCategories" component={MenCategories} />
          <Stack.Screen name="WomenCategories" component={WomenCategories} />
          <Stack.Screen name="About" component={AboutScreen} />
          <Stack.Screen name="Contact" component={ContactScreen} />
          <Stack.Screen name="AddProducts" component={AddProducts} />
          <Stack.Screen name="AllCategories" component={AllCategories} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
