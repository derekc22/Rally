import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';

export default function CheckoutScreen() {
    const route = useRoute();
    const clickedTicket = route.params.clickedTicket;
    // console.log(clickedTicket);
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.header}>
            <Header 
                title="" 
                showBack={true} 
                onBackPress={() => navigation.goBack()} 
            />
            </View>
            
            <ScrollView contentContainerStyle={styles.scrollView}>
                <View style={styles.header}>
                    <Text style={styles.headerText}>Checkout</Text>
                </View>
                <View style={styles.ticketInfo}>
                    <Text style={styles.ticketText}>Ticket: ???</Text>
                    <Text style={styles.ticketText}>Price: ${clickedTicket.price}</Text>
                </View>
                <View style={styles.paymentSection}>
                    <Text style={styles.sectionTitle}>Billing Information</Text>
                    <TextInput style={styles.input} placeholder="Name" />
                    <TextInput style={styles.input} placeholder="Address" />
                    <TextInput style={styles.input} placeholder="City" />
                    <TextInput style={styles.input} placeholder="State" />
                    <TextInput style={styles.input} placeholder="Zip Code" />
                    <TextInput style={styles.input} placeholder="Country" />
                </View>
                <View style={styles.paymentSection}>
                    <Text style={styles.sectionTitle}>Credit Card Information</Text>
                    <TextInput style={styles.input} placeholder="Card Number" keyboardType="numeric" />
                    <TextInput style={styles.input} placeholder="Expiration Date (MM/YY)" keyboardType="numeric" />
                    <TextInput style={styles.input} placeholder="CVV" keyboardType="numeric" />
                </View>
                <TouchableOpacity style={styles.checkoutButton}>
                    <Text style={styles.checkoutButtonText}>Proceed to Payment</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    ticketInfo: {
        marginBottom: 20,
    },
    ticketText: {
        fontSize: 18,
    },
    paymentSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    checkoutButton: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
    },
    checkoutButtonText: {
        color: '#fff',
        fontSize: 18,
    },
    header : {
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        paddingBottom: 16,
      },
});