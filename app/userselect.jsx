
// import React from 'react';
// import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';
// import { Link } from 'expo-router';

// export default function UserSelect() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
        
//         {/* Logo Element */}
//         <Image
//           source={require('../assets/img/CnR-3.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* List Your Rent Button */}
//         <Link href="/VendorLogin" >
//         <TouchableOpacity style={[styles.button, styles.listButton]} activeOpacity={0.8}>
//           <Text style={styles.buttonText}>List Your Rent</Text>
//         </TouchableOpacity>
//         </Link>

//         {/* Find Rental Button */}
//         <Link href="/CustomerLogin" >
//         <TouchableOpacity style={[styles.button, styles.findButton]} activeOpacity={0.8}>
//           <Text style={styles.buttonText}>Find Rental</Text>
//         </TouchableOpacity>
//         </Link>

//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   logo: {
//     width: 220,
//     height: 120, 
//     marginBottom: 60, // Pushes the buttons down slightly to match the image spacing
//   },
//   button: {
//     width: '85%',
//     height: 55,
//     borderRadius: 30, // Gives the fully rounded pill shape
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20, // Spacing between the two buttons
//   },
//   listButton: {
//     backgroundColor: '#2D81E5', // Darker blue from the image
//   },
//   findButton: {
//     backgroundColor: '#16A9DA', // Cyan/lighter blue from the image
//   },
//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '600',
//   },
// });







import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from 'expo-router';

export default function UserSelect() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Logo Element */}
        <Image
          source={require('../assets/img/CnR-3.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* List Your Rent Button */}
        <Link href="/VendorLogin" asChild>
          <TouchableOpacity 
            style={StyleSheet.flatten([styles.button, styles.listButton])} 
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>List Your Rent</Text>
          </TouchableOpacity>
        </Link>

        {/* Find Rental Button */}
        <Link href="/CustomerLogin" asChild>
          <TouchableOpacity 
            style={StyleSheet.flatten([styles.button, styles.findButton])} 
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Find Rental</Text>
          </TouchableOpacity>
        </Link>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 220,
    height: 120, 
    marginBottom: 60, // Pushes the buttons down slightly to match the image spacing
  },
  button: {
    width: '85%',
    height: 55,
    borderRadius: 30, // Gives the fully rounded pill shape
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20, // Spacing between the two buttons
  },
  listButton: {
    backgroundColor: '#2D81E5', // Darker blue from the image
  },
  findButton: {
    backgroundColor: '#16A9DA', // Cyan/lighter blue from the image
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});