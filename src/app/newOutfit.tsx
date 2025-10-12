import AsyncStorage from "@react-native-async-storage/async-storage";
import { IconChevronLeft, IconHome } from "@tabler/icons-react-native";
import axios from "axios";
import { router, useLocalSearchParams } from "expo-router";
import { jwtDecode } from "jwt-decode";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ClothingItem } from "../types/common";
const BASE_URL = "http://localhost:3000";
export default function NewOutfit() {
  const {
    day,
    savedOutfits: savedOutfitsString,
    selectedItems: selectedItemsString,
  } = useLocalSearchParams<{
    day: string;
    savedOutfits: string;
    selectedItems: string;
  }>();

  const selectedItems = useMemo(() => {
    try {
      return JSON.parse(selectedItemsString) as ClothingItem[];
    } catch (error) {
      console.log(error);
    }
    return [];
  }, [selectedItemsString]);

  const savedOutfits = useMemo(() => {
    try {
      return JSON.parse(savedOutfitsString) as string[];
    } catch (error) {
      console.log(error);
    }
    return [];
  }, [savedOutfitsString]);

  const [caption, setCaption] = useState("");
  const [isOotd, setIsOotd] = useState(false);
  const [occasion, setOcassion] = useState("Work");
  const [visiblilty, setVisiblity] = useState("Everyone");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (token) {
          const decoded = jwtDecode(token) as { id: string };
          setUserId(decoded.id);
        } else {
          Alert.alert("Error", "No authentication token found");
        }
      } catch (error) {
        console.error("Failed to fetch token:", error);
        Alert.alert("Error", "Failed to authenticate");
      }
    };
    fetchToken();
  }, []);

  const convertToBase64 = async (image: string) => {
    return image; // Use URL directly
  };
  const handleSave = async () => {
    if (!userId) {
      Alert.alert("Error", "User not authenticated");
      return;
    }
    setLoading(true);
    try {
      const validateItems = await Promise.all(
        selectedItems.map(async (item) => {
          const base64Image = await convertToBase64(item?.image);
          return {
            id: item.id,
            type: item?.type || "Unknown",
            image: base64Image,
            x: item.x || 0,
            y: item.y || 0,
          };
        })
      );

      const validItems = validateItems.filter((item) => item !== null);

      if (validItems.length === 0) {
        throw new Error("No valid items to save");
      }

      const outfitData = {
        userId,
        date: day,
        items: validItems,
        caption,
        occasion,
        visiblilty,
        isOotd,
      };

      const token = await AsyncStorage.getItem("userToken");
      const response = await axios.post(`${BASE_URL}/save-outfit`, outfitData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const updatedOutfits = {
        ...savedOutfits,
        [day]: response.data.outfit.items,
      };

      router.replace({
        pathname: "/(tabs)",
        params: {
          savedOutfits: JSON.stringify(updatedOutfits),
        },
      });
    } catch (error) {
      if (error instanceof Error) console.log("Save error", error.message);
    } finally {
      setLoading(false);
    }
  };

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
          <Text className="font-semibold text-lg">New Outfit</Text>
        </View>
        <View className="justify-end mr-2 w-[25%]"></View>
      </View>
      <View className="flex-1 justify-center items-center">
        {selectedItems
          ?.sort((a, b) => {
            const order = { shirt: 1, skirts: 2, pants: 3, shoes: 4 };
            return (order[a.type!] || 5) - (order[b.type!] || 5);
          })
          .map((item, index) => (
            <Image
              resizeMode="contain"
              key={index}
              source={{ uri: item?.image }}
              style={{
                width: 240,
                height: item?.type === "shoes" ? 180 : 240,
                marginBottom: index < selectedItems.length - 1 ? -60 : 0,
              }}
            />
          ))}
      </View>
      <View className="p-4">
        <TextInput
          className="pb-2 border-gray-300 border-b text-gray-500"
          placeholder="Add a caption..."
          value={caption}
          onChangeText={setCaption}
        />
        <View className="mt-4">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500">Date</Text>
            <Text className="text-black">{day || "Today"}</Text>
          </View>
          <View className="flex-row justify-between items-center mt-2">
            <Text className="text-gray-500">Add to OOTD story</Text>
            <Switch value={isOotd} onValueChange={setIsOotd} />
          </View>
          <View className="flex-row justify-between items-center mt-2 py-1">
            <Text className="text-gray-500">Ocassion</Text>
            <Text className="text-black">{occasion}</Text>
          </View>
          <View className="flex-row justify-between items-center mt-2 py-2">
            <Text className="text-gray-500">Visibility</Text>
            <Text className="text-black">{visiblilty}</Text>
          </View>
        </View>
      </View>
      <Pressable
        className="bg-black mx-4 mb-4 py-4 rounded-lg"
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text className="font-semibold text-white text-center">
            Save outfit
          </Text>
        )}
      </Pressable>
    </SafeAreaView>
  );
}
