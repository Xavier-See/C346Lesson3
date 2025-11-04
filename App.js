import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Functional component with 4 props: title, year, icon_name, poster (test)
const Movie = ({ title, year, icon_name, poster }) => {
  return (
    <View style={styles.movieBox}>
      {/* Display poster image at the top */}
      {poster && <Image source={poster} style={styles.image} />}

      {/* Icon + title/year below the image */}
      <View style={styles.infoBox}>
        <Ionicons name={icon_name} size={24} color="#555" style={styles.icon} />
        <Text style={styles.text}>
          {title} {year}
        </Text>
      </View>
    </View>
  );
};

// Exercise #5: AllMovies component
const AllMovies = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Movie
        title="Doctor Sleep"
        year="2019"
        icon_name="skull"
        poster={require('./img/DS.png')}
      />
      <Movie
        title="Avengers: Endgame"
        year="2019"
        icon_name="star"
        poster={require('./img/AE.jpg')}
      />
      <Movie
        title="Oppenheimer"
        year="2023"
        icon_name="flame"
        poster={require('./img/OP.jpg')}
      />
    </ScrollView>
  );
};

// Main App component just renders AllMovies
const App = () => {
  return <AllMovies />;
};

export default App;

// Styling
const styles = StyleSheet.create({
  container: {
    alignItems: 'center', // center movies horizontally
    paddingTop: 40,
    paddingBottom: 40, // give space to scroll bottom
    backgroundColor: '#fff',
  },
  movieBox: {
    alignItems: 'center',
    marginVertical: 20,
  },
  image: {
    width: 220,
    height: 330,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoBox: {
    flexDirection: 'row', // icon + text in one line
    alignItems: 'center',
  },
  icon: {
    marginRight: 8,
  },
  text: {
    fontSize: 20,
    color: '#333',
  },
});
