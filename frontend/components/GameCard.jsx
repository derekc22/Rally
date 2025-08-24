import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,

} from 'react-native';
import SellTicketForm from './SellTicketForm';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';


export default GameCard = ({ game }) => {
  const [showForm, setShowForm] = useState(false);
    let navigation = useNavigation();
    const { user } = useAuth();


   function handleSellTicketPress(){
      if(user.sellingTickets.length >= 6) {
        alert('You can only sell up to 6 tickets at a time.');
      } else if (user.transferPending){
        alert('You must complete your pending transfer before selling more tickets.');
      } else if (user.sellingTickets.length < 6 && !user.transferPending){ 
        setShowForm(!showForm)
      }
      
    }
  

  const handleSubmit = (formData) => {
    console.log('Form submitted:', formData);
    setShowForm(false);
    navigation.navigate('SellConfirmationScreen', { formData, game });

  };

  return (
    <View>
      <View style={styles.cardContainer}>
        <ImageBackground
          source={{ uri: game.imageURL }}
          style={styles.backgroundImage}
          imageStyle={{ opacity: 0.15 }}
        >
          <View style={styles.cardContent}>
            {/* <Text style={styles.teamName}>{game.school}</Text> */}
            <Text style={styles.teamName}>{game.school}, {game.gender} {game.sport}</Text>
            {/* <Text style={styles.teamName}>{game.gender} {game.sport}</Text> */}
            <Text style={styles.gameInfo}>{game.dateFormatted[0]} • {game.dateFormatted[1]}</Text>
            <TouchableOpacity 
              style={styles.sellButton} 
              onPress={handleSellTicketPress}
            >
              <Text style={styles.sellButtonText}>Sell Ticket</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
      {showForm && (
        <SellTicketForm 
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    height: 200,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  cardContent: {
    padding: 20,
  },

  teamName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000',
  },
  gameInfo: {
    fontSize: 16,
    color: '#667',
    marginBottom: 4,
  },
  venueText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  sellButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  sellButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});