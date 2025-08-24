import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';
import SpecialButton from './SpecialButton';
import { useAuth } from '../contexts/AuthContext'; // <-- Import your useAuth hook
import { baseURL } from '../global/globalvariables';


export default function TicketCard({ ticket, isSearchScreen }) {
  const { token, user, updateUser } = useAuth();

  const mountedRef = useRef(false);

  let isInSavedTickets = user.savedTickets.includes(ticket._id.toString());
  let isInSellingTickets = user.sellingTickets.includes(ticket._id.toString());

    const [isSaved, setIsSaved] = useState(isInSavedTickets);
    let navigation = useNavigation();

    function pressHandler(clickEvent, ticket) {
        console.log('Ticket Pressed:', ticket);
        if (isInSellingTickets) {
          // navigation.navigate('TicketDetails', {clickedTicket: ticket});
        } else{
          navigation.navigate('TicketDetails', {clickedTicket: ticket, isInSellingTickets: isInSellingTickets});
        }
    }



  async function patchSavedTicket() {
    try {
      // setIsLoading(true);

      const response = await fetch(`${baseURL}/api/v1/users/saved-tickets/${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },        
        body: JSON.stringify({ 
          ticketID: ticket._id,
          action: isSaved ? 'add' : 'remove',
          field: "savedTickets"
        }),
      });

      if (response.status === 200) {
          const updatedUser = await response.json()
          // console.log('Updated User:', updatedUser);
          updateUser(updatedUser.data.user);
      }


      // console.log("ticket=", typeof ticket._id);


    } catch (error) {
      console.error('Failed to patch tickets:', error);
    } 
    // finally {
    //   setIsLoading(false);
    // }
  }





    function handleSpecialClick(e) {
        e.stopPropagation();
        if (isInSellingTickets) {
          navigation.navigate('TicketDetails', {clickedTicket: ticket, isInSellingTickets: isInSellingTickets});
        } else{
          setIsSaved(!isSaved);
        }
    }


    useEffect(() => {
      if (!mountedRef.current) {
        // The component just mounted
        mountedRef.current = true;
        // console.log('Is Mounted 1: ', mountedRef.current);
        return;
      }
      // console.log('Is Mounted 2: ', mountedRef.current);
      // From the second render onward, run patchSavedTicket

      patchSavedTicket();
    }, [isSaved]);







    // console.log(ticket.game.imageURL)



    return (
        <TouchableOpacity 
            disabled={isInSellingTickets && isSearchScreen} 
            style={[
                styles.card,
                (isInSellingTickets && isSearchScreen) && { opacity: 0.5 }
            ]} 
            onPress={(clickEvent) => pressHandler(clickEvent, ticket)}
        >
            <Image source={{uri: ticket.game.imageURL}} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.title}>{ticket.game.school}</Text>
                <Text style={styles.title2}>{`${ticket.game.gender} ${ticket.game.sport}`}</Text>
                <Text style={styles.price}>{`${ticket.game.dateFormatted[0].slice(5)}, $${ticket.price}`}</Text>
            </View>
            {
              (isInSellingTickets && isSearchScreen) ? null : 
              <View style={styles.specialButtonContainer}>
              <SpecialButton 
                  isPressed={isSaved}
                  onPress={handleSpecialClick}
                  pressIcon={isInSellingTickets ? '🗑️' : '❤️'}
                  unpressedIcon={isInSellingTickets ? '🗑️' : '🤍'}
              />
          </View>
            }

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    width: Platform.select({
      ios: 190,
      android: 190,
    }), //,180, //170
    padding: 12,
    margin: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    // alignSelf: 'center'
  },
  image: {
    width: "100%",
    height: 120,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  info: {
    padding: 8,
    paddingBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  title2: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    color: '#4A90E2',
    fontWeight: '500',
  },
  specialButtonContainer: {
    position: 'absolute',
    top: 4,  // changed from bottom: 8
    right: 4, // changed from 8
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderRadius: 15,
    padding: 3,
  }
})




