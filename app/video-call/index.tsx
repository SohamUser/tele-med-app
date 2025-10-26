// import { CallScreen } from '@/components/call/CallScreen';
// import { HomeScreen } from '@/components/call/HomeScreen';
// import React, { useState } from 'react';
// import { SafeAreaViewBase, StyleSheet } from 'react-native';


// const apiKey = 'mmhfdzb5evj2';
// const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL3Byb250by5nZXRzdHJlYW0uaW8iLCJzdWIiOiJ1c2VyL1RhYmJ5X0lzbGFuZCIsInVzZXJfaWQiOiJUYWJieV9Jc2xhbmQiLCJ2YWxpZGl0eV9pbl9zZWNvbmRzIjo2MDQ4MDAsImlhdCI6MTc1ODEyMjIwNCwiZXhwIjoxNzU4NzI3MDA0fQ.PLbfWvXhzzkiq1LOwIUzj1OKisOA7r9p40-uafbLCw4';
// const userId = 'Tabby_Island';
// const callId = 'ILSq6UiLXHjPS7YLAvPRV';

// export default function App() {
//   const [activeScreen, setActiveScreen] = useState('home');
//   const goToCallScreen = () => setActiveScreen('call-screen');
//   const goToHomeScreen = () => setActiveScreen('home');

//   return (
//     <SafeAreaViewBase style={styles.container}>
//       {activeScreen === 'call-screen' ? (
//         <CallScreen goToHomeScreen={goToHomeScreen} callId={callId} />
//       ) : (
//         <HomeScreen goToCallScreen={goToCallScreen} />
//       )}
//     </SafeAreaViewBase>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });