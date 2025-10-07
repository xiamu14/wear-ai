import { IconHome, IconUser } from "@tabler/icons-react-native";
import { Tabs } from "expo-router";
import { cn } from "heroui-native";
import { Text, View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#333",
        headerShown: false,
        tabBarShowLabel: false,
        tabBarInactiveTintColor: "#d3d3d3",
        tabBarStyle: {
          backgroundColor: "#fff",
          height: 60,
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <IconHome size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarIcon: ({ focused, color }) => {
            return (
              <View
                className={cn(
                  "top-[-5px] relative justify-center items-center bg-[#333] rounded-full w-12 h-12"
                )}
              >
                <Text className="text-[22px] text-white leading-[28px]">+</Text>
              </View>
            );
          },
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="my"
        options={{
          title: "My",
          tabBarIcon: ({ color }) => <IconUser size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}
