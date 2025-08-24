// CustomPicker.js
import React from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function CustomPicker({
  selectedValue,
  onValueChange,
  items = [],
  placeholder = '',
  isVisible,            // Used for iOS to show/hide modal
  onClose,              // Used for closing the modal (iOS)
}) {
  const renderPickerItems = () => {
    return items.map((item) => (
      <Picker.Item key={item.value} label={item.label} value={item.value} />
    ));
  };

  // For iOS, we display the modal version
  if (Platform.OS === 'ios') {
    return (
      <Modal
        visible={isVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Picker
              selectedValue={selectedValue}
              onValueChange={(value) => {
                onValueChange(value);
                onClose(); // Close the modal automatically upon selection
              }}
              style={styles.pickerIOS}
              itemStyle={styles.pickerIOSItem}
            >
              {/* Placeholder (first item) */}
              <Picker.Item label={placeholder} value="" />
              {renderPickerItems()}
            </Picker>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }

  // For Android (or other platforms), just show the standard Picker
  return (
    <View style={styles.pickerContainer}>
      <Picker
        selectedValue={selectedValue}
        onValueChange={onValueChange}
        style={styles.pickerAndroid}
        itemStyle={styles.pickerAndroidItem}
      >
        <Picker.Item label={placeholder} value="" />
        {renderPickerItems()}
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  pickerContainer: {
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  pickerIOS: {
    color: '#000',
  },
  pickerIOSItem: {
    color: '#000',
  },
  pickerAndroid: {
    color: '#000',
  },
  pickerAndroidItem: {
    color: '#000',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 8,
    padding: 16,
    elevation: 5,
  },
  closeButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#007BFF',
  },
});
