import { getDates } from "@/src/data/date";
import {
  features,
  initialStories,
  popularItems,
  StoryType,
} from "@/src/data/story";
import { IconNotification, IconSearch } from "@tabler/icons-react-native";
import { router } from "expo-router";
import { Avatar } from "heroui-native";
import { useMemo, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const [savedOutFits, setSavedOutFits] = useState<string[]>();
  const [stories, setStories] = useState<StoryType[]>(initialStories);
  const dates = useMemo(() => getDates(), []);
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} className="flex">
        <View className="flex-1">
          <View className="flex-row justify-between items-center px-4 pt-4">
            <Text className="font-bold text-3xl">Fits</Text>
            <View className="flex-row items-center gap-3">
              <Pressable
                className="bg-[#333] px-4 py-2 rounded-full"
                hitSlop={10}
              >
                <Text className="font-semibold text-white text-sm">
                  Upgrade
                </Text>
              </Pressable>
              <Pressable hitSlop={10}>
                <IconNotification color="#333" size={24} />
              </Pressable>
              <Pressable hitSlop={10}>
                <IconSearch color="#333" size={22} />
              </Pressable>
            </View>
          </View>
          <ScrollView
            horizontal
            className="mt-4 px-4"
            showsHorizontalScrollIndicator={false}
          >
            {stories.map((item, index) => {
              return (
                <Pressable key={index} className="items-center mr-2 w-16">
                  <View className="items-center gap-2">
                    <Avatar alt="avatar" size="md">
                      <Avatar.Image source={{ uri: item.avatar }} />
                      <Avatar.Fallback />
                    </Avatar>
                    <Text
                      className="font-semibold text-sm truncate"
                      numberOfLines={1}
                    >
                      {item.username}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
          <SectionHeader title="Your Week" sub="Planner"></SectionHeader>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-4 px-4"
          >
            {dates.map((day, index) => {
              const outfit = savedOutFits?.includes(day.label);
              return (
                <View key={index} className="mr-3">
                  <Pressable
                    className="justify-center items-center bg-gray-100 rounded-lg w-24 h-36 overflow-hidden"
                    onPress={() => {
                      router.navigate({
                        pathname: "/outfit",
                        params: {
                          day: day.label,
                          savedOutfits: JSON.stringify(savedOutFits),
                        },
                      });
                    }}
                  >
                    {!outfit ? (
                      <View className="flex justify-center items-center w-full h-full">
                        <Text className="font-bold text-gray-400 text-2xl">
                          +
                        </Text>
                      </View>
                    ) : null}
                  </Pressable>
                  <Text className="mt-1 text-gray-600 text-sm text-center">
                    {day.label}
                  </Text>
                </View>
              );
            })}
            <View className="bg-transparent w-4 h-full"></View>
          </ScrollView>

          <View className="flex-row flex-wrap justify-between mt-6 px-4">
            {features.map((feature, index) => {
              return (
                <Pressable
                  key={index}
                  style={{
                    backgroundColor: [
                      "#FFF1F2",
                      "#EFF6FF",
                      "#F0FFF4",
                      "#FFFBEB",
                    ][index % 4],
                    elevation: 2,
                  }}
                  className="shadow-sm mb-4 rounded-xl w-[48%] h-36 overflow-hidden"
                >
                  <View className="p-3">
                    <Text className="font-bold text-[16px] text-gray-600">
                      {feature.title}
                    </Text>
                    <Text className="mt-1 text-gray-500 text-xs">
                      {index === 0
                        ? "Try Outfits Virtually"
                        : index == 1
                          ? "AI created new looks"
                          : index === 2
                            ? "Instant try on"
                            : "Find best colors"}
                    </Text>
                  </View>
                  <Image
                    style={{ transform: [{ rotate: "12deg" }], opacity: 0.9 }}
                    source={{ uri: feature.image }}
                    className="right-[-1] bottom-[-3] absolute rounded-lg w-20 h-20"
                    resizeMode="cover"
                  ></Image>
                </Pressable>
              );
            })}
          </View>

          <SectionHeader title="Popular this week" sub="More" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-4 pl-4"
          >
            {popularItems.map((item, idx) => (
              <View key={idx} className="mr-4 w-36">
                <Image
                  className="rounded-lg w-36 h-44"
                  source={{ uri: item?.image }}
                />
                <View className="flex-row items-center mt-2">
                  <Image
                    className="mr-2 rounded-full w-6 h-6"
                    source={{ uri: item?.profile }}
                  />
                  <Text className="font-medium text-xs">{item.username}</Text>
                </View>
                <Text className="mt-1 text-gray-500 text-xs">
                  {item.itemName}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function SectionHeader({
  title,
  sub,
}: {
  title: string;
  sub?: React.ReactNode;
}) {
  return (
    <View className="flex-row justify-between items-center mt-6 px-4">
      <Text className="font-bold text-[#333] text-lg">{title}</Text>
      {sub ? <Text className="text-gray-500">{sub}</Text> : null}
    </View>
  );
}
