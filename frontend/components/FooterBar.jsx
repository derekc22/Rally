import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Requires expo/vector-icons installation
import { useNavigation } from '@react-navigation/native';

const FooterBar = ({ activeTab }) => {
  let navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => navigation.navigate('SearchScreen')}
      >
        <Ionicons 
          name="search" 
          size={24} 
          color={activeTab === 'Search' ? '#007AFF' : '#8E8E93'} 
        />
        <Text style={[
          styles.tabText, 
          activeTab === 'Search' && styles.activeTabText
        ]}>Search</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => navigation.navigate('MyTicketsScreen')}
      >
        <Ionicons 
          name="ticket-outline" 
          size={24} 
          color={activeTab === 'MyTickets' ? '#007AFF' : '#8E8E93'} 
        />
        <Text style={[
          styles.tabText, 
          activeTab === 'MyTickets' && styles.activeTabText
        ]}>My Tickets</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => navigation.navigate('AccountScreen')}
      >
        <Ionicons 
          name="person-outline" 
          size={24} 
          color={activeTab === 'Account' ? '#007AFF' : '#8E8E93'} 
        />
        <Text style={[
          styles.tabText, 
          activeTab === 'Account' && styles.activeTabText
        ]}>Account</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 12,
    marginTop: 4,
    color: '#8E8E93',
  },
  activeTabText: {
    color: '#007AFF',
  }
});

export default FooterBar;