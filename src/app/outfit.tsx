import {
  IconCamera,
  IconChevronLeft,
  IconGenderFemale,
  IconGenderMale,
  IconHome,
  IconShirt,
  IconSparkles,
} from "@tabler/icons-react-native";
import { router, useLocalSearchParams } from "expo-router";
import { cn } from "heroui-native";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { popularClothes } from "../data/images";

export default function Outfit() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const [selected, setSelected] = useState<number[]>([]);
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* custom page navigation header */}
      <View className="flex-row justify-between items-center mt-2 px-4">
        <Pressable
          hitSlop={20}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            }
          }}
          className="w-[25%]"
        >
          {router.canGoBack() ? (
            <IconChevronLeft size={26} color={"#333"}></IconChevronLeft>
          ) : (
            <IconHome size={26} color={"#333"}></IconHome>
          )}
        </Pressable>
        <View className="flex-1 justify-center items-center">
          <Text className="font-semibold text-lg">Add outfit</Text>
        </View>
        <View className="justify-end w-[25%]">
          <Text
            className="text-gray-500 text-sm text-right truncate"
            numberOfLines={1}
          >
            {day}
          </Text>
        </View>
      </View>
      {/*  */}
      <View className="flex-row justify-around mt-4 px-4">
        {[
          {
            name: "Selfie",
            icon: <IconCamera color="#333" size={22}></IconCamera>,
          },
          {
            name: "Suggestions",
            icon: <IconSparkles color="#333" size={22}></IconSparkles>,
          },
          {
            name: "Saved Outfits",
            icon: <IconShirt color="#333" size={22}></IconShirt>,
          },
        ].map((item, index) => {
          return (
            <Pressable
              className="items-center bg-gray-100 py-3 rounded-md w-[30%]"
              key={index}
            >
              {item.icon}
              <Text className="mt-1 font-semibold text-sm">{item.name}</Text>
            </Pressable>
          );
        })}
      </View>
      <ScrollView className="flex-1 mt-4 px-4">
        <Text className="font-semibold text-lg">Popular Cloths</Text>
        <View className="flex-row flex-wrap justify-start gap-[1%] mt-2 mb-20 px-4">
          {popularClothes?.map((item, index) => (
            <Pressable
              className={cn(
                "relative p-1 border-2 border-transparent rounded-md w-[32%]",
                {
                  " border-gray-300": selected.includes(item.id),
                }
              )}
              key={index}
              onPress={() => {
                setSelected((prev) =>
                  prev.includes(item.id)
                    ? prev.filter((id) => id !== item.id)
                    : [...prev, item.id]
                );
              }}
            >
              <Image
                className="rounded-md w-full h-32"
                source={{ uri: item?.image }}
                resizeMode="contain"
              />
              <View
                className={cn(
                  "top-2 right-2 absolute justify-center items-center p-[4px] rounded-full",
                  {
                    hidden: item.gender === "unisex",
                    "bg-[#51a2ff]": item.gender === "m",
                    "bg-[#ff6467]": item.gender === "f",
                  }
                )}
              >
                {item.gender === "m" ? (
                  <IconGenderMale size={13} color={"#fff"} />
                ) : item.gender === "f" ? (
                  <IconGenderFemale size={13} color={"#fff"} />
                ) : null}
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
