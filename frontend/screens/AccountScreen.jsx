import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  TextInput,
  FlatList,
  Animated 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FooterBar from '../components/FooterBar';
import { useAuth } from '../contexts/AuthContext'; // <-- Import your useAuth hook


export default function AccountScreen() {
  const [expandedSection, setExpandedSection] = useState(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const { token, user, updateUser } = useAuth();


  // Mock purchase history data
  const purchases = [
    { id: '1', date: '2024-03-15', item: 'Premium Plan', amount: '$9.99' },
    { id: '2', date: '2024-02-15', item: 'Premium Plan', amount: '$9.99' },
  ];

  const receivedBids = [
    { id: '1', date: '2024-03-16', item: 'Vintage Camera', amount: '$150', status: 'Pending' },
    { id: '2', date: '2024-03-14', item: 'Antique Watch', amount: '$300', status: 'Accepted' },
  ];

  const sentBids = [
    { id: '1', date: '2024-03-15', item: 'Classic Guitar', amount: '$400', status: 'Pending' },
    { id: '2', date: '2024-03-13', item: 'Art Print', amount: '$75', status: 'Rejected' },
  ];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const renderPurchaseItem = ({ item }) => (
    <View style={styles.purchaseItem}>
      <Text style={styles.purchaseDate}>{item.date}</Text>
      <Text style={styles.purchaseTitle}>{item.item}</Text>
      <Text style={styles.purchaseAmount}>{item.amount}</Text>
    </View>
  );

  const renderReceivedBidItem = ({ item }) => (
    <View style={styles.bidItem}>
      <View style={styles.bidMainInfo}>
        <Text style={styles.purchaseDate}>{item.date}</Text>
        <Text style={styles.purchaseTitle}>{item.item}</Text>
        <Text style={[styles.bidStatus, 
          { color: item.status === 'Accepted' ? '#34C759' : 
                   item.status === 'Rejected' ? '#FF3B30' : '#FF9500' 
          }]}>{item.status}</Text>
      </View>
      {item.status === 'Pending' && (
        <View style={styles.bidActions}>
          <TouchableOpacity 
            style={[styles.bidButton, styles.acceptButton]}
            onPress={() => handleAcceptBid(item.id)}
          >
            <Text style={styles.bidButtonText}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.bidButton, styles.rejectButton]}
            onPress={() => handleRejectBid(item.id)}
          >
            <Text style={styles.bidButtonText}>Reject</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  const renderSentBidItem = ({ item }) => (
    <View style={styles.bidItem}>
      <View style={styles.bidMainInfo}>
        <Text style={styles.purchaseDate}>{item.date}</Text>
        <Text style={styles.purchaseTitle}>{item.item}</Text>
        <Text style={[styles.bidStatus, 
          { color: item.status === 'Accepted' ? '#34C759' : 
                   item.status === 'Rejected' ? '#FF3B30' : '#FF9500' 
          }]}>{item.status}</Text>
      </View>
      {item.status === 'Pending' && (
        <View style={styles.bidActions}>
          <TouchableOpacity 
            style={[styles.bidButton, styles.withdrawButton]}
            onPress={() => handleWithdrawBid(item.id)}
          >
            <Text style={styles.bidButtonText}>Withdraw</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, <Text style={styles.userName}>{user.name}</Text></Text>
      </View>

      <TouchableOpacity 
        style={styles.section} 
        onPress={() => toggleSection('purchases')}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Purchase History</Text>
          <Ionicons 
            name={expandedSection === 'purchases' ? 'chevron-up' : 'chevron-down'} 
            size={24} 
            color="#007AFF" 
          />
        </View>
        {expandedSection === 'purchases' && (
          <FlatList
            data={purchases}
            renderItem={renderPurchaseItem}
            keyExtractor={item => item.id}
            style={styles.purchaseList}
          />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.section}
        onPress={() => toggleSection('receivedBids')}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Received Bids</Text>
          <Ionicons 
            name={expandedSection === 'receivedBids' ? 'chevron-up' : 'chevron-down'} 
            size={24} 
            color="#007AFF" 
          />
        </View>
        {expandedSection === 'receivedBids' && (
          <FlatList
            data={receivedBids}
            renderItem={renderReceivedBidItem}
            keyExtractor={item => item.id}
            style={styles.purchaseList}
          />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.section}
        onPress={() => toggleSection('sentBids')}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sent Bids</Text>
          <Ionicons 
            name={expandedSection === 'sentBids' ? 'chevron-up' : 'chevron-down'} 
            size={24} 
            color="#007AFF" 
          />
        </View>
        {expandedSection === 'sentBids' && (
          <FlatList
            data={sentBids}
            renderItem={renderSentBidItem}
            keyExtractor={item => item.id}
            style={styles.purchaseList}
          />
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.section}
        onPress={() => toggleSection('password')}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Change Password</Text>
          <Ionicons 
            name={expandedSection === 'password' ? 'chevron-up' : 'chevron-down'} 
            size={24} 
            color="#007AFF" 
          />
        </View>
        {expandedSection === 'password' && (
          <View style={styles.passwordForm}>
            <TextInput
              style={styles.input}
              placeholder="Current Password"
              secureTextEntry
              value={currentPassword}
              onChangeText={setCurrentPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="New Password"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Update Password</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete Account</Text>
      </TouchableOpacity>


      <FooterBar activeTab="Account" />

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    padding: 16,
  },
  header: {
    marginTop: 60,
    marginBottom: 50,
  },
  greeting: {
    fontSize: 28,
    color: '#8E8E93',
  },
  userName: {
    fontWeight: 'bold',
    color: '#000',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 23,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  purchaseList: {
    marginTop: 12,
  },
  purchaseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  purchaseDate: {
    color: '#8E8E93',
    fontSize: 14,
  },
  purchaseTitle: {
    flex: 1,
    marginHorizontal: 12,
    fontSize: 14,
  },
  purchaseAmount: {
    fontWeight: '600',
    fontSize: 14,
  },
  passwordForm: {
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F2F2F7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  logoutText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  bidStatus: {
    fontSize: 14,
    fontWeight: '500',
    marginRight: 8,
  },
  bidItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  bidMainInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bidDetails: {
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 16,
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#667',
  },
  priceValue: {
    fontWeight: '600',
    color: '#1a1a1a',
  },
  bidActions: {
    flexDirection: 'row',
    gap: 8,
  },
  bidButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#34C759',
  },
  rejectButton: {
    backgroundColor: '#FF3B30',
  },
  withdrawButton: {
    backgroundColor: '#FF9500',
  },
  bidButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  }
});
