// SearchBar.js
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Platform } from 'react-native';

export default function SearchBar({ searchQuery, setSearchQuery, togglePickers, isPickerVisible, placeHolderText }) {
  return (
    <View style={styles.search}>
      {/* <Text style={styles.titleLabel}>Search</Text> */}
      {/* { title ? <Text style={styles.titleLabel}>Search</Text> : null } */}
      <TextInput
        style={styles.searchInput}
        placeholder={placeHolderText}
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholderTextColor="#aaa"
      />
      { togglePickers &&
        <TouchableOpacity style={styles.toggleButton} onPress={togglePickers}>
          <Text style={styles.toggleButtonText}>
            {isPickerVisible ? '▲ Hide Filters' : '▼ Show Filters'}
          </Text>
        </TouchableOpacity>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    // marginTop: Platform.select({
    //   ios: 5,
    //   android: 50,
    // }),
  },
  titleLabel: {
    fontSize: 19,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
    letterSpacing: 0.5,
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#f5f5f5',
  },
  toggleButton: {
    marginTop: Platform.select({
      ios: 13,
      android: 8,
    }),
    marginBottom: Platform.select({
      ios: 0,
      android: -3,
    }),
    alignItems: 'center',
  },
  toggleButtonText: {
    fontSize: 14,
    color: '#007BFF',
  },
});
