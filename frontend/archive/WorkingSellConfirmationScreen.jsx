import React, {useEffect} from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { baseURL } from '../global/globalvariables';












const SellConfirmationScreen = () => {

  let { token, user, updateUser } = useAuth();
  let navigation = useNavigation();
  let route = useRoute();
  const { formData, game } = route.params;
  let newTicket;



  async function patchTransferPending(transferPending) {
    try {
      // setIsLoading(true);

      const response = await fetch(`${baseURL}/api/v1/users/transfer-pending/${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },        
        body: JSON.stringify({ 
          transferPending: transferPending,
        }),
      });

      // console.log("THE RESPONSE IS:", response);

      if (response.status === 200) {
          const fetchedData = await response.json()
          // console.log('Updated User:', updatedUser);
          updateUser(fetchedData.data.user);
      }

      // console.log("ticket=", typeof ticket._id);


    } catch (error) {
      console.error('Failed to patch transfer pending:', error);
    } 
    // finally {
    //   setIsLoading(false);
    // }
  }




  async function getTransferPending(){
    try {
      // setIsLoading(true);

      let response = await fetch(`${baseURL}/api/v1/users/transfer-pending/${user.id}`, { 
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });


      let fetchedData = await response.json();

      updateUser(fetchedData.data.user);

    } catch (err) {
        setError(err.message);
        console.error('Failed to fetch tickets:', err);
    } 
    // finally {
    //   setIsLoading(false);
    // }
  }




    async function postTicket() {
      try {
        // setIsLoading(true);
        // console.log("GAME!!!!!!!!!!!:", game)

        const response = await fetch(`${baseURL}/api/v1/tickets`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },        
          body: JSON.stringify({ 
            price: formData.price,
            allowBid: formData.allowBid,
            game: game._id,
          }),
        });
  
        // console.log("POST TICKET")
        if (response.status === 201) {
          console.log('New Ticket: INCOMING');
            newTicket = (await response.json()).data.ticket
            console.log('New Ticket:', newTicket);

        }
  
      } catch (error) {
        console.error('Failed to post ticket:', error);
      } 
      // finally {
      //   setIsLoading(false);
      // }
    }





    async function patchSellingTicket() {
      try {
        // setIsLoading(true);
  
        const response = await fetch(`${baseURL}/api/v1/users/selling-tickets/${user.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },        
          body: JSON.stringify({ 
            ticketID: newTicket._id,
            action: 'add',
            field: "sellingTickets"
          }),
        });
        console.log("NEW TICKET:", newTicket)
  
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


    useEffect(() => {
      async function handleSellRequest() {
        try {
          // console.log("patching transfer pending to true");
          await patchTransferPending(true); // Step 1 // TODO EXTREMELY IMPORTANT CHANGE THIS BACK TO TRUE
    
          const id = setTimeout(async () => {
            // console.log("checking transfer pending");
            await getTransferPending(); // Step 2
    
            if (!user.transferPending) { // Step 3
              // console.log("posting ticket");
              await postTicket();
    
              if (newTicket) {
                // console.log("patching selling ticket");
                await patchSellingTicket();
              } else {
                console.error("Failed to post ticket; newTicket is undefined");
              }
              
            }
            // console.log("patching transfer pending to false");
            await patchTransferPending(false); // Step 4
          }, 50000);
    
          return () => clearTimeout(id); // Cleanup
        } catch (error) {
          console.error("Error during useEffect execution:", error);
        }
      }
    
      handleSellRequest();
    }, []);
    










  const currentTime = new Date();
  const futureTime = new Date(currentTime.getTime() + 10 * 60 * 1000);   // Create a new Date object for 5 minutes from now
  const dateString = futureTime.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'}); // Format the date (e.g., "Tue, Jan 14")
  const timeString = futureTime.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', hour12: true}); // Format the time in 12-hour format (e.g., "2:05 PM")


  return (
    <View style={styles.container}>
      <Header title="" showBack={true} onBackPress={() => navigation.goBack()} />
      
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <View style={styles.circleBackground}>
              <Ionicons name="checkmark-sharp" size={40} color="#fff" />
            </View>
          </View>
          
          <Text style={styles.title}>Request Submitted!</Text>
          <Text style={styles.subtitle}>You will receive email confirmation shortly.</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Next Steps</Text>
          <Text style={styles.infoText}>To complete your listing:</Text>
          <Text style={styles.bulletPoint}>• Please transfer your ticket to Rally (rally@usc.edu) within 10 minutes {`(by ${dateString} at ${timeString})`}. 
            If the ticket is not received within this time period, the listing request will be automatically rejected.
            For instructions on how to transfer your ticket, please visit the 'My Account' page.</Text>

          {formData.allowBid ? <Text style={styles.bulletPoint}>• When bids are submitted, you will receive both push and email notification. You can accept or decline the bid from the 'My Tickets' page.</Text> : null}
          <Text style={styles.bulletPoint}>• You can remove your listing from Rally at any time prior to the ticket being purchased. To do so, navigate to the 'My Tickets' page. </Text>
          <Text style={styles.bulletPoint}>• If your ticket is purchased, you will receive both push and email notification. Payments are processed using your saved payment method.</Text>
          <Text style={styles.bulletPoint}>• You can not have more than 1 pending ticket transfer at a time.</Text>
          <Text style={styles.bulletPoint}>• You can not have more than 5 active listings at a time.</Text>

          



        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Listing Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Game:</Text>
            <Text style={styles.detailValue}>{game.school} {game.gender} {game.sport} </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}></Text>
            <Text style={styles.detailValue}>{game.dateFormatted[0]} @ {game.dateFormatted[1]} </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Price:</Text>
            <Text style={styles.detailValue}>${formData.price}</Text>
          </View>
          {/* {formData.allowBid && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Minimum Bid:</Text>
              <Text style={styles.detailValue}>${formData.minPrice}</Text>
            </View>
          )} */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Accepting Bids:</Text>
            <Text style={styles.detailValue}>{formData.allowBid ? 'Yes' : 'No'}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    marginBottom: 16,
  },
  circleBackground: {
    backgroundColor: '#4CAF50',
    width: 50,
    height: 50,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 23,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#667',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#667',
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#667',
    marginLeft: 8,
    marginBottom: 6,
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#667',
  },
  detailValue: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '500',
  },
});

export default SellConfirmationScreen;