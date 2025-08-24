// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// import InputField from '../components/InputField';
// import TicketResults from '../components/TicketResults';





// export default function SearchScreen() {


//   return (
//     <>
//       <View style={styles.container}>    
//         <InputField label="Search" placeholder="Enter school..." />
//         <TicketResults />
//       </View>
    
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });


import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { useState } from 'react';
import InputField from '../components/InputField';
import TicketResults from '../components/TicketResults';

export default function SearchScreen() {
  const [selectedField, setSelectedField] = useState('name');
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    {label: 'Name', value: 'name'},
    {label: 'School', value: 'school'},
    {label: 'Grade', value: 'grade'},
    {label: 'Subject', value: 'subject'}
  ]);

  return (
    <>
      <View style={styles.container}>    
        <View style={styles.searchContainer}>
          <View style={styles.inputContainer}>
            <InputField label="Search" placeholder={`Enter Game...`} />
          </View>
          <View style={styles.pickerContainer}>
            <DropDownPicker
              open={open}
              value={selectedField}
              items={items}
              setOpen={setOpen}
              setValue={setSelectedField}
              setItems={setItems}
              style={styles.picker}
              containerStyle={styles.pickerInner}
              dropDownContainerStyle={styles.dropDown}
            />
          </View>
        </View>
        <TicketResults />
      </View>
    </> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    marginBottom: 20,
    gap: 10, // Add space between elements
    zIndex: 1000,
  },
  inputContainer: {
    flex: 3, // Increase this value to make search wider
    width: '100%',
  },
  pickerContainer: {
    flex: 1, // Keep this at 1 to make dropdown narrower
  },
  picker: {
    borderColor: '#ccc',
    backgroundColor: '#fff',
    minHeight: 40,
    width: '100%', // Ensure picker takes full width of container
  },
  dropDown: {
    borderColor: '#ccc',
    backgroundColor: '#fff',
  }
});
