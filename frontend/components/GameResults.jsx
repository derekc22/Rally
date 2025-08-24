import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';

import GameCard from './GameCard';

export default function GameResults({games}) {

    return (
        
        <FlatList 
            data={games}
            renderItem={({ item }) => <GameCard game={item}/>}
            keyExtractor={(item) => item._id.toString()}
            // numColumns={2}
            // columnWrapperStyle={styles.row}
            // contentContainerStyle={styles.container}
            // Add padding to bottom of list to account for footer
            contentInset={{ bottom: 10 }}
            // contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.listContainer}
        />
    );
}


const styles = StyleSheet.create({
    listContainer: {
      padding: 16,
    },
  });