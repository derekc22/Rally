import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';  

export default function TicketDetails() {
    const route = useRoute();
    const navigation = useNavigation();

    const clickedTicket = route.params.clickedTicket;
    const isInSellingTickets = route.params.isInSellingTickets;
    // console.log(clickedTicket)


    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.header}>
            <Header 
                title="" 
                showBack={true} 
                onBackPress={() => navigation.goBack()} 
            />
            </View>

            <ScrollView style={styles.scrollView}>
            

                <View style={styles.imageContainer}>
                    <Image 
                        source={{uri: clickedTicket.game.imageURL}} 
                        style={styles.image}
                        resizeMode="cover"
                    />
                </View>

                <View style={styles.detailsContainer}>
                    <Text style={styles.title}>{`${clickedTicket.game.school}, ${clickedTicket.game.sport}`}</Text>
                    <Text style={styles.price}>${clickedTicket.price}</Text>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoText}>📍 Location • Virtual Event</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoText}>🕒 Date • {`${clickedTicket.game.dateFormatted[0]} @ ${clickedTicket.game.dateFormatted[1]}`}</Text>
                    </View>

                    <View style={styles.descriptionContainer}>
                        <Text style={styles.descriptionTitle}>About this ticket</Text>
                        <Text style={styles.description}>
                            { `Seat: ${clickedTicket.seat} ` || 'No description available'}
                        </Text>
                    </View>
                </View>
            </ScrollView>
            
            <View style={styles.bottomContainer}>

                <View style={styles.actionButtons}>

                    {
                        isInSellingTickets ?  
                        <TouchableOpacity style={styles.deleteButton} onPress={console.log('Delete Ticket')}>
                            <Text style={styles.purchaseButtonText}>Delete Ticket</Text>
                        </TouchableOpacity>

                        : (
                            clickedTicket.allowBid ?
                            
                            <>          

                            <TouchableOpacity style={styles.bidButton} onPress={() => navigation.navigate('BidScreen', {clickedTicket})}>
                                <Text style={styles.bidButtonText}>Place Bid</Text>
                            </TouchableOpacity>


                            <TouchableOpacity style={styles.purchaseButton} onPress={() => navigation.navigate('CheckoutScreen', {clickedTicket})}>
                                    <Text style={styles.purchaseButtonText}>Buy Now</Text>
                            </TouchableOpacity>

                            </>

                            :
                            
                            <TouchableOpacity style={styles.purchaseButton} onPress={() => navigation.navigate('CheckoutScreen', {clickedTicket})}>
                                <Text style={styles.purchaseButtonText}>Buy Now</Text>
                            </TouchableOpacity>



                        )
                    }





                     

                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        flex: 1,
    },
    imageContainer: {
        height: 350,
        backgroundColor: '#f5f5f5',
    },
    header : {
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        paddingBottom: 16,
      },
    image: {
        width: '100%',
        height: '100%',
    },
    detailsContainer: {
        padding: 20,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    price: {
        fontSize: 20,
        color: '#2196F3',
        fontWeight: '600',
        marginBottom: 20,
    },
    infoRow: {
        marginBottom: 12,
    },
    infoText: {
        fontSize: 16,
        color: '#667',
    },
    descriptionContainer: {
        marginTop: 24,
    },
    descriptionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
    },
    bottomContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    actionButtons: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    bidButton: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        padding: 15,
        borderRadius: 8,
        marginRight: 8,
    },
    purchaseButton: {
        flex: 1,
        backgroundColor: '#2196F3',
        padding: 15,
        borderRadius: 8,
    },
    deleteButton: {
        flex: 1,
        backgroundColor: '#FF3B30',
        padding: 15,
        borderRadius: 8,
    },
    bidButtonText: {
        color: '#333',
        textAlign: 'center',
        fontWeight: '600',
    },
    purchaseButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '600',
    },
});