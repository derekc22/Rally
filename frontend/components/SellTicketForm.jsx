import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Switch,
  StyleSheet,
} from 'react-native';
import React, { useState } from 'react';

export default function SellTicketForm ({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    price: '',
    // seat: '',
    allowBid: false,
    // minPrice: ''
  });

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.input}
        placeholder="Price"
        value={formData.price}
        onChangeText={(text) => setFormData({...formData, price: text})}
        keyboardType="numeric"
      />
      {/* <TextInput
        style={styles.input}
        placeholder="Seat"
        value={formData.seat}
        onChangeText={(text) => setFormData({...formData, seat: text})}
      /> */}
      <View style={styles.switchContainer}>
        <Text>Allow Bid</Text>
        <Switch
          value={formData.allowBid}
          onValueChange={(value) => setFormData({...formData, allowBid: value})}
        />
      </View>
      {/* {formData.allowBid && (
        <TextInput
          style={styles.input}
          placeholder="Minimum Price"
          value={formData.minPrice}
          onChangeText={(text) => setFormData({...formData, minPrice: text})}
          keyboardType="numeric"
        />
      )} */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.submitButton} onPress={() => onSubmit(formData)}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  formContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: -8,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
  },
  cancelButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  }
})