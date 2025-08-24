// SearchScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Platform,
  ActivityIndicator
} from 'react-native';
import TicketResults from '../components/TicketResults';
import SearchBar from '../components/SearchBar';
import CustomPicker from '../components/CustomPicker';
import { baseURL } from '../global/globalvariables';
import FooterBar from '../components/FooterBar';
// import * as SecureStore from 'expo-secure-store';
import { useAuth } from '../contexts/AuthContext'; // <-- Import your useAuth hook
import Header from '../components/Header';

let slugify = require('slugify');






function formatRequest(searchQuery, selectedSport, selectedSort) {
  
  const params = [];

  if (searchQuery) {
    // params.push(`slug=${searchQuery.split(' ').join('').toLowerCase()}`);
    params.push(`slug=${slugify(searchQuery, { lower: true })}`);
  }
  
  if (selectedSport) {
    // params.push(`sport=${selectedSport.charAt(0).toUpperCase() + selectedSport.slice(1)}`);
    params.push(`sport=${selectedSport}`);
  }

  if (selectedSort) {
    if (selectedSort === 'Recent') { params.push(`sort=${"-"+"postDate"}`) } 
    else { params.push(`sort=${selectedSort.toLowerCase()}`) }
    // params.push(`sort=${selectedSort}`);
  }

  const queryString = params.length > 0 ? `?${params.join('&')}` : '';
  
  return `${baseURL}/api/v1/tickets${queryString}`;

}




export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('');
  const [selectedSort, setSelectedSort] = useState('');
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  let { token } = useAuth()

  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


  // iOS-specific modal states
  const [isSportModalVisible, setIsSportModalVisible] = useState(false);
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);

  // console.log("selectedSort", selectedSort)
  // console.log("selectedSport", selectedSport)

  const animation = useRef(new Animated.Value(0)).current;

  const sportPickerItems = [
    // { label: 'Select Sport:', value: '' },
    { label: 'Football', value: 'Football' },
    { label: 'Baseball', value: 'Baseball' },
    { label: 'Basketball', value: 'Basketball' },
  ];

  const sortPickerItems = [
    { label: 'Game ', value: 'Game' },
    { label: 'Price', value: 'Price' },
    { label: 'Recent', value: 'Recent' },
    // { label: 'Date', value: 'Date' },
    // { label: 'Rating', value: 'Rating' },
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









  async function getTickets(controller){
    try {
      setIsLoading(true);

      let request = formatRequest(searchQuery, selectedSport, selectedSort);
      console.log('Request:', request);

  

      let response = await fetch(request, { 
        signal: controller.signal,
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },


        });

      if (!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`)
      }        

      let fetchedData = await response.json();

      setTickets(fetchedData.data.tickets)
      // tickets.current = fetchedData.data.tickets

    } catch (err){
      if (err.name === 'AbortError'){}
      else {
        setError(err.message);
        console.error('Failed to fetch tickets:', err);
      }
    } finally {
      setIsLoading(false);
    }
  }


  useEffect(
    function (){

      const controller = new AbortController();

      getTickets(controller);

      return function cleanup(){
        controller.abort();
      }

    }, [searchQuery, selectedSport, selectedSort]);





  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>

        {/* <Header title="" showBack={false} /> */}

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          togglePickers={togglePickers}
          isPickerVisible={isPickerVisible}
          // title="Search"
          placeHolderText="Search for tickets..."
        />

        <Animated.View
          style={[
            styles.pickerWrapper,
            {
              maxHeight: animation,
              overflow: 'hidden',
              marginTop: -1, // Overlap with search border
            },
          ]}
        >
          {isPickerVisible && (
            <>
              {Platform.OS === 'ios' ? (
              <>
                {/* We place both buttons side by side in a row */}
                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setIsSportModalVisible(true)}
                  >
                    <Text style={styles.modalButtonText}>
                      {selectedSport ? selectedSport : 'Select Sport:'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setIsSortModalVisible(true)}
                  >
                    <Text style={styles.modalButtonText}>
                      {selectedSort ? selectedSort : 'Sort By:'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* iOS CustomPicker modals */}
                <CustomPicker
                  selectedValue={selectedSport}
                  onValueChange={setSelectedSport}
                  items={sportPickerItems}
                  placeholder="Select Sport"
                  isVisible={isSportModalVisible}
                  onClose={() => setIsSportModalVisible(false)}
                />
                <CustomPicker
                  selectedValue={selectedSort}
                  onValueChange={setSelectedSort}
                  items={sortPickerItems}
                  placeholder="Sort By"
                  isVisible={isSortModalVisible}
                  onClose={() => setIsSortModalVisible(false)}
                />
              </>
            ) : (
              <>
                {/* On Android, the pickers also appear inline (side by side). */}
                <View style={styles.buttonRow}>
                  <View style={{ flex: 1 }}>
                    <CustomPicker
                      selectedValue={selectedSport}
                      onValueChange={setSelectedSport}
                      items={sportPickerItems}
                      placeholder="Select Sport:"
                      isVisible={true}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <CustomPicker
                      selectedValue={selectedSort}
                      onValueChange={setSelectedSort}
                      items={sortPickerItems}
                      placeholder="Sort By:"
                      isVisible={true}
                    />
                  </View>
                </View>
              </>
            )}

            </>
          )}
        </Animated.View>
      </View>

      {isLoading ? ( <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />) : 
      ( (tickets.length > 0) ?<TicketResults tickets={tickets} isSearchScreen={true} /> : <Text style={styles.noResultsText}>No tickets found...</Text> )}

      {/* { (tickets.length > 0) ? <TicketResults tickets={tickets} /> : <Text style={styles.noResultsText}>No tickets found...</Text>}  */}

      <FooterBar activeTab="Search" />

    </SafeAreaView>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    zIndex: 1, // Ensure search container stays above results
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: Platform.select({
      ios: 5,
      android: 50,
    }),
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  // Row container for the two buttons
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly', // or 'space-between'
    alignItems: 'center',
    marginTop: 0,
  },
  modalButton: {
    width: 130,              // narrower button width
    paddingVertical: 10,
    backgroundColor: '#e3e3e3',
    borderRadius: 8,         // rounded corners
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  modalButtonText: {
    fontSize: 16,
    color: '#333',
  },
  noResultsText: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
    marginTop: 80,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

});
