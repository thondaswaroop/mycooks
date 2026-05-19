import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  ScrollView,
} from 'react-native';
import { Text, Input, Button } from '../../components';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ChefHeader from '../../components/ChefHeader';
import { useAlert } from '../../context/AlertContext';
import { globalStyles } from '../../Resources';
import { styles } from './commonChefStyles';
import { GlobalColors } from '../../styles/Colors';

type OrderStatus = 'Received' | 'In-Progress' | 'Completed' | 'Declined';

interface Order {
  id: string;
  image: string;
  title: string;
  subscription: string;
  notes: string;
  orderNo: string;
  status: OrderStatus;
  declineReason?: string;
}

const ChefHomeScreen = () => {
  const [filter, setFilter] = useState<OrderStatus>('Received');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [declineModalVisible, setDeclineModalVisible] = useState(false);
  const [declineReason, setDeclineReason] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const { showAlert } = useAlert();

  const [orders, setOrders] = useState<Order[]>(
    Array.from({ length: 5 }, (_, i) => ({
      id: i.toString(),
      image:
        'https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg',
      title: 'Chilli Baby Corn (V)',
      subscription: 'Yes',
      notes: 'Spicy, No eggs',
      orderNo: '12589634' + i,
      status: 'Received',
    }))
  );

  const handleAction = (id: string, status: OrderStatus) => {
    const updated = orders.map(order =>
      order.id === id
        ? status === 'Received'
          ? { ...order, status: 'In-Progress' }
          : status === 'In-Progress'
            ? { ...order, status: 'Completed' }
            : order
        : order
    );
    setOrders(updated);
    if (status === 'Received') setFilter('In-Progress');
    else if (status === 'In-Progress') setFilter('Completed');
  };

  const confirmDecline = (id: string) => {
    showAlert({
      title: 'Confirm',
      message: 'Are you sure you want to decline this order?',
      type: 'confirm',
      confirmText: 'Yes',
      cancelText: 'No',
      onConfirm: () => {
        setSelectedOrderId(id);
        setDeclineReason('');
        setDeclineModalVisible(true);
      },
    });
  };

  const submitDecline = () => {
    if (!declineReason.trim()) {
      showAlert({
        title: 'Reason Required',
        message: 'Please enter a reason before declining.',
        type: 'info',
        onConfirm: () => { },
      });
      return;
    }

    const updated = orders.map(order =>
      order.id === selectedOrderId
        ? { ...order, status: 'Declined', declineReason }
        : order
    );
    setOrders(updated);
    setDeclineModalVisible(false);
    setFilter('Declined');
  };

  const filtered = orders.filter(o => o.status === filter);
  const count = {
    Received: orders.filter(o => o.status === 'Received').length,
    'In-Progress': orders.filter(o => o.status === 'In-Progress').length,
    Completed: orders.filter(o => o.status === 'Completed').length,
    Declined: orders.filter(o => o.status === 'Declined').length,
  };

  return (
    <View style={styles.container}>
      <ChefHeader />
      <View style={styles.body}>
        <Text variant="subtitle" weight="bold" style={globalStyles.mBottom10}>
          Orders
        </Text>

        {/* Tabs */}
        {/* Scrollable Tabs */}
        {/* Scrollable Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 5,
            gap: 8,
          }}
          style={{
            marginBottom: 20,    // ✅ separates tabs from the order list
          }}
        >
          {(['Received', 'In-Progress', 'Completed', 'Declined'] as OrderStatus[]).map(label => {
            const isActive = filter === label;
            const iconMap: any = {
              Received: 'call-received',
              'In-Progress': 'lock-clock',
              Completed: 'check-circle-outline',
              Declined: 'cancel',
            };
            return (
              <TouchableOpacity
                key={label}
                activeOpacity={0.8}
                style={[
                  styles.filterButton,
                  { minWidth: 100, paddingHorizontal: 10 },
                  isActive && styles.activeFilter,
                ]}
                onPress={() => setFilter(label)}
              >
                <View style={[styles.iconRow, { justifyContent: 'center' }]}>
                  <MaterialIcons
                    name={iconMap[label]}
                    size={13}
                    color={isActive ? '#fff' : '#666'}
                    style={{ marginRight: 6 }}
                  />
                  <Text
                    variant="xSmall"
                    weight="bold"
                    style={[{ color: isActive ? '#fff' : '#555' }]}
                  >
                    {`${label} (${count[label]})`}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>



        {/* Orders List */}
        <FlatList
          data={filtered}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 50, color: '#aaa' }}>
              No orders in this category.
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
                  <Text variant="small" style={globalStyles.mBottom10}>
                    Order No: {item.orderNo}
                  </Text>

                  <View style={styles.orderRow}>
                    <Image source={{ uri: item.image }} style={styles.foodImage} />
                    <View style={styles.orderDetails}>
                      <Text variant="caption" weight="bold">
                        {item.title}
                      </Text>
                      <Text variant="small">
                        <Text weight="bold">Subscription:</Text> {item.subscription}
                      </Text>
                      <Text variant="small">
                        <Text weight="bold">Notes:</Text> {item.notes}
                      </Text>
                      {item.status === 'Declined' && item.declineReason && (
                        <Text variant="xSmall" style={{ color: 'red', marginTop: 4 }}>
                          Reason: {item.declineReason}
                        </Text>
                      )}
                    </View>

                    <View>
                      {item.status === 'Received' && (
                        <>
                          <TouchableOpacity
                            style={styles.acceptBtn}
                            onPress={() => handleAction(item.id, item.status)}
                          >
                            <Text variant="xSmall" weight="bold" style={styles.acceptText}>
                              Accept
                            </Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            style={styles.declineBtn}
                            onPress={() => confirmDecline(item.id)}
                          >
                            <Text variant="xSmall" weight="bold" style={styles.declineText}>
                              Decline
                            </Text>
                          </TouchableOpacity>
                        </>
                      )}

                      {item.status === 'In-Progress' && (
                        <TouchableOpacity
                          style={[styles.acceptBtn, { backgroundColor: '#FFEBB5' }]}
                          onPress={() => handleAction(item.id, item.status)}
                        >
                          <Text variant="small" weight="bold">Mark as Done</Text>
                        </TouchableOpacity>
                      )}

                      {item.status === 'Completed' && (
                        <View style={[styles.acceptBtn, { backgroundColor: '#E0FFE0' }]}>
                          <Text style={[styles.acceptText, { color: 'green' }]}>Completed</Text>
                        </View>
                      )}

                      {item.status === 'Declined' && (
                        <View style={[styles.declineBtn, { backgroundColor: '#FDECEC' }]}>
                          <Text style={[styles.declineText, { color: '#D11A2A' }]}>Declined</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.expandedSection}>
                    <Text variant="small">👨‍🍳 Chef Instructions: Serve hot and fresh.</Text>
                    <Text variant="small">🕒 Delivery Time: 6:00 PM</Text>
                    <Text variant="small">💬 Customer: "Please avoid too much spice."</Text>
                  </View>
                )}
              </View>
            );
          }}
        />
      </View>

      {/* Decline Reason Popup (Styled like AddMenuScreen) */}
      <Modal
        visible={declineModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDeclineModalVisible(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={[globalStyles.modalContainer, { padding: 20, maxHeight: 350 }]}>
            <View style={[globalStyles.modalHeader, globalStyles.flex]}>
              <Text style={globalStyles.modalTitle}>Reason for Decline</Text>
              <TouchableOpacity onPress={() => setDeclineModalVisible(false)}>
                <Icon name="close" size={22} color={GlobalColors.colors.black} />
              </TouchableOpacity>
            </View>

            <Input
              label="Decline Reason"
              placeholder="Enter your reason..."
              value={declineReason}
              onChangeText={setDeclineReason}
              multiline
            />
            <View style={globalStyles.mTop20}>
              <Button label="Submit the Reason" onPress={submitDecline} />
            </View>

          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ChefHomeScreen;
