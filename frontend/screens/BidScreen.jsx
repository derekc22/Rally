import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import Header from '../components/Header';

export default function BidScreen({ navigation }) {
  const [bidAmount, setBidAmount] = useState('');
  const route = useRoute();
  const ticket = route.params.clickedTicket;

  const handleSubmitBid = () => {
    // Add your bid submission logic here
    console.log('Bid submitted:', bidAmount);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header 
          title="" 
          showBack={true} 
          onBackPress={() => navigation.goBack()} 
        />
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Place Your Bid</Text>
          <Text style={styles.gameInfo}>
            {ticket.game.school} {ticket.game.gender} {ticket.game.sport}
          </Text>
          <Text style={styles.dateInfo}>
            {ticket.game.dateFormatted[0]} • {ticket.game.dateFormatted[1]}
          </Text>

          <View style={styles.priceContainer}>
            <View style={styles.priceBox}>
              <Text style={styles.priceLabel}>Current Price</Text>
              <Text style={styles.priceValue}>${ticket.price}</Text>
            </View>
            <View style={styles.priceBox}>
              <Text style={styles.priceLabel}>Min. Bid Amount</Text>
              <Text style={styles.priceValue}>${Math.floor(ticket.price * 0.9)}</Text>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Your Bid Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              value={bidAmount}
              onChangeText={setBidAmount}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleSubmitBid}
          >
            <Text style={styles.submitButtonText}>Submit Bid</Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            Note: Your bid must be at least 90% of the current price. 
            You will be notified if your bid is accepted or rejected.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    flex: 1,
    padding: 16,
  },

  header : {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  gameInfo: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  dateInfo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  priceBox: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: '600',
    color: '#007AFF',
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

