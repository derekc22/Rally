import {
  StyleSheet,
  Text,
  View,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Platform,
  Modal,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useState, useRef } from 'react';
import TicketResults from '../components/TicketResults';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState(''); // Default to an empty string
  const [selectedSort, setSelectedSort] = useState(''); // Default to an empty string
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [isSportModalVisible, setIsSportModalVisible] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const sportPickerItems = [
    { label: 'Football', value: 'Football' },
    { label: 'Baseball', value: 'Baseball' },
    { label: 'Basketball', value: 'Basketball' },
  ];

  const sortPickerItems = [
    { label: 'Price', value: 'Price' },
    { label: 'Recent', value: 'Recent' },
    { label: 'Rating', value: 'Rating' },
  ];

  const togglePickers = () => {
    if (isPickerVisible) {
      Animated.timing(animation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setIsPickerVisible(false));
    } else {
      setIsPickerVisible(true);
      Animated.timing(animation, {
        toValue: 150,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const renderPickerItems = (items) =>
    items.map((item) => (
      <Picker.Item key={item.value} label={item.label} value={item.value} />
    ));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.search}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for tickets"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#aaa"
        />
        <TouchableOpacity style={styles.toggleButton} onPress={togglePickers}>
          <Text style={styles.toggleButtonText}>
            {isPickerVisible ? '▲ Hide Filters' : '▼ Show Filters'}
          </Text>
        </TouchableOpacity>
        <Animated.View
          style={[
            styles.pickerWrapper,
            {
              maxHeight: animation,
            },
          ]}
        >
          {isPickerVisible && (
            <>
              {Platform.OS === 'ios' ? (
                <>
                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setIsSportModalVisible(true)}
                  >
                    <Text style={styles.modalButtonText}>
                      {selectedSport ? selectedSport : 'Select Sport'}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setIsSortModalVisible(true)}
                  >
                    <Text style={styles.modalButtonText}>
                      {selectedSort ? selectedSort : 'Sort By'}
                    </Text>
                  </TouchableOpacity>

                  {/* Sport Modal */}
                  <Modal
                    visible={isSportModalVisible}
                    animationType="slide"
                    transparent={true}
                  >
                    <View style={styles.modalContainer}>
                      <View style={styles.modalContent}>
                        <Picker
                          selectedValue={selectedSport}
                          onValueChange={(value) => {
                            setSelectedSport(value);
                            setIsSportModalVisible(false);
                          }}
                          style={{ color: '#000' }}          // <-- Add color for iOS
                          itemStyle={{ color: '#000' }}      // <-- Add item color for iOS
                        >
                          <Picker.Item label="Select Sport" value="" />
                          {renderPickerItems(sportPickerItems)}
                        </Picker>
                        <TouchableOpacity
                          style={styles.closeButton}
                          onPress={() => setIsSportModalVisible(false)}
                        >
                          <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>


                  {/* Sort Modal */}
                  <Modal
                    visible={isSortModalVisible}
                    animationType="slide"
                    transparent={true}
                  >
                    <View style={styles.modalContainer}>
                      <View style={styles.modalContent}>
                        <Picker
                          selectedValue={selectedSort}
                          onValueChange={(value) => {
                            setSelectedSort(value);
                            setIsSortModalVisible(false);
                          }}
                          style={{ color: '#000' }}         
                          itemStyle={{ color: '#000' }}     
                        >
                          <Picker.Item label="Sort By" value="" />
                          {renderPickerItems(sortPickerItems)}
                        </Picker>
                        <TouchableOpacity
                          style={styles.closeButton}
                          onPress={() => setIsSortModalVisible(false)}
                        >
                          <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>

                </>
              ) : (
                <>
                  <View style={styles.pickerContainer}>
                    <Picker
                      selectedValue={selectedSport}
                      onValueChange={(value) => setSelectedSport(value)}
                    >
                      <Picker.Item label="Select Sport" value="" />
                      {renderPickerItems(sportPickerItems)}
                    </Picker>
                  </View>

                  <View style={styles.pickerContainer}>
                    <Picker
                      selectedValue={selectedSort}
                      onValueChange={(value) => setSelectedSort(value)}
                    >
                      <Picker.Item label="Sort By" value="" />
                      {renderPickerItems(sortPickerItems)}
                    </Picker>
                  </View>
                </>
              )}
            </>
          )}
        </Animated.View>
      </View>
      <TicketResults />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  search: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#f5f5f5',
  },
  toggleButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  toggleButtonText: {
    fontSize: 16,
    color: '#007BFF',
  },
  pickerWrapper: {
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
  },
  pickerContainer: {
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  modalButton: {
    marginVertical: 8,
    padding: 12,
    backgroundColor: '#e3e3e3',
    borderRadius: 5,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  pickerItem: {
    fontSize: 18,
    color: '#000',
  },
});
