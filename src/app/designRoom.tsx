import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Dimensions, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { ClothingItem } from "../types/common";

const { width, height } = Dimensions.get("window");

const DraggableClothingItem = ({ item }: { item: ClothingItem }) => {
  const translateX = useSharedValue(item?.x);
  const translateY = useSharedValue(item?.y);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX + item.x;
      translateY.value = e.translationY + item.y;
    })
    .onEnd(() => {
      item.x = translateX.value;
      item.y = translateY.value;
    });

  const animateStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    position: "absolute",
    zIndex: item.type === "shirt" || item.type === "skirts" ? 20 : 10,
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animateStyle}>
        <Image
          resizeMode="contain"
          style={{ width: 240, height: item?.type === "shoes" ? 120 : 240 }}
          source={{ uri: item?.image }}
        />
      </Animated.View>
    </GestureDetector>
  );
};

export default function DesignRoom() {
  const {
    day,
    savedOutfits,
    selectedItems: selectedItemsString,
  } = useLocalSearchParams<{
    day: string;
    savedOutfits: string;
    selectedItems: string;
  }>();

  const [clothes, setClothes] = useState<ClothingItem[]>([]);

  useEffect(() => {
    try {
      const selectedItems = JSON.parse(selectedItemsString) as ClothingItem[];
      const initialClothes = selectedItems.map((item) => {
        const xPosition = width / 2 - 120;
        let yPosition;
        const shirtItem = selectedItems.find((i) => i.type === "shirt");
        const pantsItem = selectedItems.find((i) => i.type === "pants");
        // const shoesItems = selectedItems.find((i) => i.type === "shoes");

        if (item.type === "shirt" || item.type === "skirts") {
          yPosition = height / 2 - 240 - 100;
        } else if (item.type === "pants") {
          yPosition = shirtItem ? height / 2 - 100 : height / 2;
        } else if (item.type === "shoes") {
          yPosition =
            pantsItem || shirtItem ? height / 2 + 100 : height / 2 + 60;
        } else {
          yPosition = height / 2; // Default
        }

        return { ...item, x: xPosition, y: yPosition };
      });
      setClothes(initialClothes);
    } catch (error) {
      console.log(error);
    }
  }, [selectedItemsString]);

  return (
    <SafeAreaView className="flex-1 bg-[#333]">
      <View className="flex-row justify-between items-center p-4">
        <Text className="text-white text-lg">{day}</Text>
        <Pressable
          onPress={() => {
            router.replace({
              pathname: "/newOutfit",
              params: {
                day,
                savedOutfits,
                selectedItems: selectedItemsString,
              },
            });
          }}
          className="bg-gray-700 p-2 px-4 rounded-md"
        >
          <Text className="text-white">Next</Text>
        </Pressable>
      </View>
      <View className="flex-1 overflow-hidden">
        {clothes?.map((item) => (
          <DraggableClothingItem key={item.id} item={item} />
        ))}
      </View>
      <View className="flex-row justify-between p-4">
        <Pressable className="bg-gray-700 p-3 px-4 rounded-md">
          <Text className="text-white">Add Clothes</Text>
        </Pressable>
        <Pressable className="bg-gray-700 p-3 px-4 rounded-md">
          <Text className="text-white">Stickers</Text>
        </Pressable>
        <Pressable className="bg-gray-700 p-3 px-4 rounded-md">
          <Text className="text-white">Background</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
