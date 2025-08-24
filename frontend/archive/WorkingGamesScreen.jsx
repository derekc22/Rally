import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GameCard = ({ game, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.cardContainer}>
    <ImageBackground
      source={{ uri: game.teamLogo }}
      style={styles.backgroundImage}
      imageStyle={{ opacity: 0.2 }}
    >
      <View style={styles.cardContent}>
        <Text style={styles.teamName}>{game.teamName}</Text>
        <Text style={styles.gameInfo}>{game.date} • {game.time}</Text>
        <Text style={styles.venueText}>{game.venue}</Text>
        <TouchableOpacity style={styles.sellButton}>
          <Text style={styles.sellButtonText}>Sell Ticket</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  </TouchableOpacity>
);

const GamesScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Dummy data - replace with your API call
  const games = [
    {
      id: '1',
      homeTeam: 'Lakers',
      awayTeam: 'Warriors',
      date: '2024-03-25',
      time: '7:30 PM',
      venue: 'Crypto.com Arena',
      homeTeamLogo: 'https://example.com/lakers.png',
      awayTeamLogo: 'https://example.com/warriors.png'
    }
    // Add more games...
  ];

  const renderGameCard = ({ item }) => (
    <GameCard
      game={item}
      onPress={() => navigation.navigate('SellTicket', { gameId: item.id })}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upcoming Games</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search games..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
      ) : (
        <FlatList
          data={games}
          renderItem={renderGameCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  listContainer: {
    padding: 16,
  },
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
    color: '#666',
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
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GamesScreen;