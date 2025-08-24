import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';

import TicketCard from './TicketCard'; // Assuming TicketCard component exists in same directory

export default function TicketResults({tickets, isSearchScreen}) {

    return (
        
        <FlatList 
            data={tickets}
            renderItem={({ item }) => <TicketCard ticket={item} isSearchScreen={isSearchScreen}/>}
            keyExtractor={(item) => item._id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.container}
            // Add padding to bottom of list to account for footer
            contentInset={{ bottom: 10 }}
            contentInsetAdjustmentBehavior="automatic"
        />
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 5,
        paddingBottom: 90, // Added padding bottom (footer height + extra space)
    },
    row: {
        flex: 1,
        justifyContent: 'space-between',

    }
});