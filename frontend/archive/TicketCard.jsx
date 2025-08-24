import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import SaveButton from './SaveButton';

export default function TicketCard({ ticket }) {
    const [isSaved, setIsSaved] = useState(false);
    let navigation = useNavigation();

    function pressHandler(clickEvent, ticket) {
        // console.log('Ticket Pressed:', ticket);
        navigation.navigate('TicketDetails', {clickedTicket: ticket});
    }

    return (
        <TouchableOpacity style={styles.card} onPress={(clickEvent) => pressHandler(clickEvent, ticket)}>
            <Image source={ticket.image} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.title}>{ticket.school}</Text>
                <Text style={styles.title}>{`${ticket.sport}, ${ticket.date[0]}`}</Text>
                <Text style={styles.price}>{`$${ticket.price}, Seat ${ticket.seat} `}</Text>
            </View>
            <View style={styles.saveButtonContainer}>
                <SaveButton 
                    isSaved={isSaved}
                    onPress={(e) => {
                        e.stopPropagation();
                        setIsSaved(!isSaved);
                    }}
                />
            </View>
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
    width: 180, //170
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
  price: {
    fontSize: 15,
    color: '#4A90E2',
    fontWeight: '500',
  },
  saveButtonContainer: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
  }
})
