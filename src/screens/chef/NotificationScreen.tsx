import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const notifications = [
  // Sample notifications, could be fetched from API
  {
    id: '1',
    title: 'Order Confirmed',
    message: 'Your order #1024 has been confirmed.',
    time: '2 mins ago',
  },
  {
    id: '2',
    title: 'New Review',
    message: 'A customer left a 5-star review on your breakfast dish!',
    time: '1 hour ago',
  },
];

const NotificationScreen = () => {
  const renderItem = ({ item }:any) => (
    <View style={styles.card}>
      <Ionicons name="notifications" size={24} color="#00bcd4" />
      <View style={styles.cardText}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {notifications.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="notifications-off-outline" size={80} color="#b3e5fc" />
          <Text style={styles.emptyText}>No notifications for you at this time.</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    alignItems: 'center',
  },
  cardText: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  message: {
    fontSize: 14,
    color: '#374151',
    marginTop: 2,
  },
  time: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#374151',
    marginTop: 12,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
