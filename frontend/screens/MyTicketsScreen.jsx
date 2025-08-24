import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Animated,
  Platform
} from 'react-native';
import TicketResults from '../components/TicketResults';
import FooterBar from '../components/FooterBar';
import { baseURL } from '../global/globalvariables';
import { useAuth } from '../contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

export default function MyTicketsScreen() {
  const [activeTab, setActiveTab] = useState('saved');
  const [activeTickets, setActiveTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [scaleValue] = useState(new Animated.Value(1));
  let { token, user } = useAuth();
  let navigation = useNavigation();


  function handleAdd() {
    if(user.sellingTickets.length >= 6) {
      alert('You can only sell up to 6 tickets at a time.');
    } else if (user.transferPending){
      alert('You must complete your pending transfer before selling more tickets.');
    } else if (user.sellingTickets.length < 6 && !user.transferPending){ 
      console.log(user)
      navigation.navigate('GamesScreen');
    }
  }
  
async function getTickets(){
    try {
      setIsLoading(true);

      let response = await fetch(`${baseURL}/api/v1/users/${activeTab}-tickets/${user.id}`, { 
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      console.log(`${baseURL}/api/v1/users/${activeTab}-tickets/${user.id}`)

      if (!response.ok){
        setActiveTickets([]);
      } 
      // TODO: MAKE THIS BETTER
      // MAKE THE CONDITIONAL CHECK MORE SPECIFIC, nOT JUST A  CATCH-ALL WHEN THE RESPONSE IS NOT OK
      // Specifically, we should only set this to empty when the active tab tickets list is empty

      let fetchedData = await response.json();

      // console.log("damn", fetchedData.data);

      setActiveTickets(fetchedData.data.tickets);

    } catch (err) {
        setError(err.message);
        console.error('Failed to fetch tickets:', err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    // console.log("activeTab:", activeTab)
    getTickets();
  }, [activeTab]);
  


  // console.log('Active Tickets:', activeTickets);


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topSection}>
        {/* <Header title="" showBack={false} /> */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'saved' && styles.activeTab]}
            onPress={() => setActiveTab('saved')}
          >
            <Text style={[styles.tabText, activeTab === 'saved' && styles.activeTabText]}>
              Saved
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tab, activeTab === 'selling' && styles.activeTab]}
            onPress={() => setActiveTab('selling')}
          >
            <Text style={[styles.tabText, activeTab === 'selling' && styles.activeTabText]}>
              Selling
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomSection}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
        ) : (
          activeTickets.length > 0 ? (
            <TicketResults tickets={activeTickets} />
          ) : (
            <Text style={styles.noResultsText}>No tickets found...</Text>
          )
        )}
      </View>

      {activeTab === 'selling' && (
        <TouchableOpacity style={styles.fabButton} onPress={handleAdd}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}

      <FooterBar activeTab="MyTickets" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topSection: {
    backgroundColor: '#fff',
  },
  bottomSection: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  tabSection: {
    flexDirection: 'column',
    marginTop: 10,
    marginBottom: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
    marginTop: Platform.select({
      ios: 15,
      android: 50,
    }),
    // paddingTop: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#667',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
    marginTop: 80,
  },
  titleLabel: {
    fontSize: 19,
    fontWeight: '600',
    marginBottom: 0,
    color: '#333',
    letterSpacing: 0,
    marginTop:34,
    marginLeft: 12
  },
  fabButton: {
    position: 'absolute',
    bottom: 90,
    right: 30,
    backgroundColor: '#007AFF',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
});