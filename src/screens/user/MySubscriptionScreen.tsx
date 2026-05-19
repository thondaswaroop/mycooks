import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { Text } from '../../components';
import { globalStyles } from '../../Resources';
import { styles } from './styles/commonUserStyles';
import UserProfileHeader from '../../components/UserProfileHeader';

type OrderStatus = 'Daily' | 'Weekly';

interface Order {
  id: string;
  image: string;
  title: string;
  subscription: string;
  notes: string;
  orderNo: string;
  status: OrderStatus;
}

const MySubscriptionScreen = () => {
  const [filter, setFilter] = useState<OrderStatus>('Daily');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const [orders, setOrders] = useState<Order[]>(
    Array.from({ length: 5 }, (_, index) => ({
      id: index.toString(),
      image:
        'https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg',
      title: 'Chilli Baby Corn (V)',
      subscription: 'Yes',
      notes: 'Spicy, No eggs',
      orderNo: '12589634' + index,
      status: 'Daily',
    }))
  );

  const filteredOrders = orders.filter((order) => order.status === filter);

  // ✅ Count per status
  const DailyCount = orders.filter(o => o.status === 'Daily').length;
  const inProgressCount = orders.filter(o => o.status === 'Weekly').length;

  return (
    <View style={styles.container}>
      <UserProfileHeader />

      <View style={styles.body}>
        <Text variant="subtitle" weight="bold" style={globalStyles.mBottom20}>Your Subscription's</Text>

        {/* ✅ Filter Tabs with Count */}
        <View style={styles.filterRow}>
          {[
            { label: 'Daily', icon: 'call-Daily', count: DailyCount },
            { label: 'Weekly', icon: 'lock-clock', count: inProgressCount },
          ].map(({ label, icon, count }) => {
            const isActive = filter === label;
            return (
              <TouchableOpacity
                key={label}
                style={[styles.filterButton, isActive && styles.activeFilter]}
                onPress={() => setFilter(label as OrderStatus)}
              >
                <View style={styles.iconRow}>
                  <Text
                    variant="xSmall"
                    weight="bold"
                    style={[isActive && styles.activeFilterText]}
                  >
                    {`${label} (${count})`}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 50, color: '#aaa' }}>
              No subscriptions in this category.
            </Text>
          }
          renderItem={({ item }) => {
            const isExpanded = expandedOrderId === item.id;

            return (
              <View style={styles.orderCard}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() =>
                    setExpandedOrderId(isExpanded ? null : item.id)
                  }
                >
                  <Text variant="small" style={globalStyles.mBottom10}>Order No: {item.orderNo}</Text>
                  <View style={styles.orderRow}>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.foodImage}
                    />
                    <View style={styles.orderDetails}>
                      <Text variant="caption" weight="bold">{item.title}</Text>
                      <Text variant="small">
                        <Text weight="bold">Subscription:</Text> {item.subscription}
                      </Text>
                      <Text variant="small">
                        <Text weight="bold">Notes:</Text> {item.notes}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.expandedSection}>
                    <Text variant="small">👨‍🍳 Chef Instructions: Serve hot and fresh.</Text>
                    <Text variant="small">🕒 Delivery Time: 6:00 PM</Text>
                    <Text variant="small">💬 Customer Message: "Please avoid too much spice."</Text>
                  </View>
                )}
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default MySubscriptionScreen;
