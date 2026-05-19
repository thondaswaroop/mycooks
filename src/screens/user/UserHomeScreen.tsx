import React, { useState } from "react";
import {
  View,
  ScrollView,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";
import { Text } from "../../components";
import { imagesBucket } from "../../Resources";
import { styles } from "./styles/commonUserStyles";
import { resolveImage } from "../../utils/commonUtil";
import { demoChefs, chefMenus } from "../../mock/mockData";

/* ─────────── Header ─────────── */
const UserProfileHeader: React.FC = () => {
  const navigation: any = useNavigation();
  const [zipCode, setZipCode] = useState("");

  const handleSearch = () => {
    Keyboard.dismiss();
    if (zipCode.length >= 4) {
      console.log("Search ZIP:", zipCode);
    }
  };

  return (
    <View style={{ marginBottom: 50 }}>
      <View style={styles.headerWrapper}>
        <View style={styles.headerBar}>
          {/* left */}
          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Image source={imagesBucket.logo} style={styles.avatar} />
          </TouchableOpacity>

          {/* center */}
          <View style={styles.locationCenter}>
            <Text style={styles.locationLabel}>Deliver to</Text>
            <Text style={styles.locationText}>Hyderabad, 500081</Text>
          </View>

          {/* right */}
          <TouchableOpacity
            style={styles.bellWrap}
            onPress={() => navigation.navigate("NotificationScreen")}
          >
            <Feather name="bell" size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* floating search pill */}
      <View style={styles.pill}>
        <Icon name="location-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
        <TextInput
          placeholder="Search your zipcode"
          placeholderTextColor="#f2f2f2"
          value={zipCode}
          onChangeText={setZipCode}
          keyboardType="numeric"
          style={styles.input}
          maxLength={6}
        />
        <TouchableOpacity onPress={handleSearch}>
          <Icon name="search-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* ─────────── Main Screen ─────────── */
const UserHomeScreen: React.FC = () => {
  const [selectedChef, setSelectedChef] = useState<number | null>(null);
  const navigation: any = useNavigation();
  const selectedMenu = selectedChef ? chefMenus[selectedChef] || [] : [];

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
      <UserProfileHeader />

      {/* Chefs */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Top Chefs</Text>
        <FlatList
          data={demoChefs}
          horizontal
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 8, paddingRight: 8 }}
          renderItem={({ item }) => {
            const isSelected = selectedChef === item.id;
            return (
              <TouchableOpacity
                style={[
                  {
                    marginRight: 14,
                    alignItems: "center",
                    padding: 10,
                    borderRadius: 12,
                    backgroundColor: isSelected ? "#00BEE7" : "#fff",
                    // shadowColor: "#000",
                    shadowOpacity: 0.1,
                    marginBottom:10,  
                  },
                ]}
                onPress={() => setSelectedChef(item.id)}
              >
                <Image
                  source={resolveImage(item.img)}
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 35,
                    marginBottom: 8,
                  }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "600",
                    color: isSelected ? "#fff" : "#333",
                  }}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Dishes */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Menu</Text>
        {selectedMenu.length > 0 ? (
          selectedMenu.map((dish) => (
            <TouchableOpacity
              key={dish.id}
              style={{
                marginBottom: 16,
                borderRadius: 12,
                overflow: "hidden",
                backgroundColor: "#fff",
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 3,
              }}
              onPress={() => navigation.navigate("ItemView", { dish })}
            >
              {/* Dish Image with Price Badge */}
              <View style={{ position: "relative" }}>
                <Image source={resolveImage(dish.img)} style={{ width: "100%", height: 160 }} />
                <View
                  style={{
                    position: "absolute",
                    bottom: 8,
                    right: 8,
                    backgroundColor: "#00BEE7",
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 20,
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "700" }}>
                    ${dish.price.toFixed(2)}
                  </Text>
                </View>
              </View>

              {/* Dish Content */}
              <View style={{ padding: 12 }}>
                <Text style={{ fontWeight: "700", fontSize: 15, marginBottom: 4 }}>
                  {dish.name}
                </Text>
                <Text numberOfLines={2} style={{ fontSize: 13, color: "#666" }}>
                  {dish.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ textAlign: "center", marginTop: 20, color: "#666" }}>
            {selectedChef ? "No menu available for this chef." : "Select a chef to view menu"}
          </Text>
        )}
      </View>
    </ScrollView>
  );
};

export default UserHomeScreen;
