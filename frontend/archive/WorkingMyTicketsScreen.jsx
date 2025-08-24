import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  Text,
  ActivityIndicator
} from 'react-native';
import TicketResults from '../components/TicketResults';
import FooterBar from '../components/FooterBar';
import { baseURL } from '../global/globalvariables';
import { useAuth } from '../contexts/AuthContext';



export default function MyTicketsScreen() {
  const [activeTab, setActiveTab] = useState('saved');
  const [activeTickets, setActiveTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  let { token, user } = useAuth();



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
      <Text style={styles.titleLabel}>My Tickets</Text>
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

      {activeTab === 'selling' && (
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 15,
            borderRadius: 8,
            marginTop: 25,
            marginBottom: 10,
            marginHorizontal: 90,
            alignItems: 'center'
          }}
          onPress={() => navigation.navigate('SellTicket')}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>
            Sell a Ticket
          </Text>
        </TouchableOpacity>
      )}

      {isLoading ? ( <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />) : 
      ( (activeTickets.length > 0) ? <TicketResults tickets={activeTickets} /> : <Text style={styles.noResultsText}>No tickets found...</Text> )}

      <FooterBar activeTab="MyTickets" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginTop: 10,
    marginBottom: 10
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
    color: '#666',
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
  }
});