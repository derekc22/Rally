import React, { useEffect, useState } from 'react';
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
import GameResults from '../components/GameResults';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../contexts/AuthContext'; // <-- Import your useAuth hook
import { baseURL } from '../global/globalvariables';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';

const GamesScreen = () => {

  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  let { token } = useAuth()
  const [games, setGames] = useState([]);
  let navigation = useNavigation();

  async function getGames(controller){
    try {

      setIsLoading(true);  

      let request = `${baseURL}/api/v1/games`
      if (searchQuery) request += `?slug=${searchQuery}`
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

      setGames(fetchedData.data.games)

    } catch (err){
      if (err.name === 'AbortError'){}
      else {
        setError(err.message);
        console.error('Failed to fetch games:', err);
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(
    function (){

      const controller = new AbortController();

      getGames(controller);

      return function cleanup(){
        controller.abort();
      }

    }, [searchQuery]);

  return (
    <View style={{ flex: 1 }}>
      {/* Top section with white background */}
      <View style={{ backgroundColor: '#fff' }}>
        {/* Place all content above search bar here */}
        <Header title="" showBack={true} onBackPress={() => navigation.goBack()} />
        <View style={styles.searchBarContainer}>
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            togglePickers={false}
            isPickerVisible={false}
            placeHolderText="Search for schools..."
          />
        </View>
      </View>

      {/* Bottom section with gray background */}
      <View style={{ flex: 1, backgroundColor: '#f5f7fa' }}>
        {/* Place all content below search bar here */}
        {isLoading ? ( <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />) : 
        ( (games.length > 0) ?<GameResults games={games} /> : <Text style={styles.noResultsText}>No games found...</Text> )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
});

export default GamesScreen;