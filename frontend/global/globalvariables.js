import { Platform } from 'react-native';

const baseURL = Platform.select({
    ios: 'http://192.168.1.81:3000',
    android: 'http://10.0.2.2:3000',
  });


  export { baseURL };