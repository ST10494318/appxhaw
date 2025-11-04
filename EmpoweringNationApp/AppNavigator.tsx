import React, { JSX } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';

import HomeScreen from './HomeScreen';
import CoursesScreen from './CoursesScreen';
import AboutScreen from './AboutScreen';
import GetQuoteScreen from './GetQuoteScreen';
import CourseDetailScreen from './CourseDetailScreen';

type RootTabParamList = {
  Home: undefined;
  Courses: undefined;
  GetQuote: undefined;
  About: undefined;
};

type CoursesStackParamList = {
  CoursesList: undefined;
  CourseDetail: { courseId: string };
};

const Tab = createBottomTabNavigator<RootTabParamList>();
const CoursesStack = createStackNavigator<CoursesStackParamList>();

function CoursesStackNavigator() {
  return (
    <CoursesStack.Navigator screenOptions={{ headerShown: false }}>
      <CoursesStack.Screen name="CoursesList" component={CoursesScreen} />
      <CoursesStack.Screen name="CourseDetail" component={CourseDetailScreen} />
    </CoursesStack.Navigator>
  );
}

export default function AppNavigator(): JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }: { route: RouteProp<RootTabParamList, keyof RootTabParamList> }): BottomTabNavigationOptions => ({
        tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Courses') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'GetQuote') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2c5530',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={CoursesStackNavigator} />
      <Tab.Screen name="GetQuote" component={GetQuoteScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}