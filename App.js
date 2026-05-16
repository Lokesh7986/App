import { StatusBar } from 'expo-status-bar';
import React from 'react'; 
// ADD View and Text to this import line
import { Text, View } from 'react-native'; 
import "./global.css";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-yellow-400 font-bold text-2xl">
        Hii this app !
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}