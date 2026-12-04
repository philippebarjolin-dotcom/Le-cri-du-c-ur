

import React, { useState } from 'react';

import {

  View,

  Text,

  ScrollView,

  TouchableOpacity,

  StyleSheet,

  SafeAreaView

} from 'react-native';

export default function App() {

  const [page, setPage] = useState('Accueil');

  const menu = ['Accueil', 'Prières', 'Témoignages', 'Bible'];

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.logo}>♡</Text>

        <Text style={styles.title}>LE CRI DU CŒUR</Text>

        <Text style={styles.subtitle}>

          Un cœur ouvert à Dieu

        </Text>

        <View style={styles.hero}>

          <Text style={styles.heroTitle}>

            Bienvenue dans ta maison spirituelle

          </Text>

          <Text style={styles.heroText}>

            Ici, tu peux déposer tes peines,

            partager ta foi et retrouver l'espérance.

          </Text>

          <Text style={styles.verse}>

            « L'Éternel est près de ceux qui ont le cœur brisé. »

          </Text>

          <Text style={styles.reference}>Psaume 34:19</Text>

        </View>

        <Text style={styles.heading}>{page}</Text>

        {page === 'Accueil' && (

          <>

            <Text style={styles.description}>

              Dieu entend chaque cri du cœur.

              Tu n'es jamais seul.

            </Text>

            <Text style={styles.description}>

              Prends un instant pour lui parler.

            </Text>

          </>

        )}

        {page === 'Prières' && (

          <Text style={styles.description}>

            Seigneur Jésus, viens toucher les cœurs,

            apporter la paix, la guérison et l'espérance.

            Amen.

          </Text>

        )}

        {page === 'Témoignages' && (

          <Text style={styles.description}>

            Chaque histoire peut devenir un témoignage

            d'espérance. Bientôt, tu pourras partager

            ton histoire avec la communauté.

          </Text>

        )}

        {page === 'Bible' && (

          <Text style={styles.description}>

            « Je puis tout par celui qui me fortifie. »

            {'\n'}Philippiens 4:13

          </Text>

        )}

        <Text style={styles.heading}>Explorer</Text>

        {menu.map(item => (

          <TouchableOpacity

            key={item}

            style={styles.button}

            onPress={() => setPage(item)}

          >

            <Text style={styles.buttonText}>{item}</Text>

          </TouchableOpacity>

        ))}

        <Text style={styles.footer}>

          LE CRI DU CŒUR

          {'\n'}Foi • Amour • Espérance

        </Text>

      </ScrollView>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: '#FFFDF8'

  },

  content: {

    padding: 24,

    paddingTop: 45

  },

  logo: {

    fontSize: 65,

    color: '#C6A15B',

    textAlign: 'center'

  },

  title: {

    fontSize: 29,

    fontWeight: 'bold',

    color: '#B18B45',

    textAlign: 'center',

    letterSpacing: 2

  },

  subtitle: {

    fontSize: 17,

    color: '#777',

    textAlign: 'center',

    marginTop: 10

  },

  hero: {

    backgroundColor: '#F8F0DE',

    padding: 24,

    borderRadius: 22,

    marginTop: 35

  },

  heroTitle: {

    fontSize: 23,

    fontWeight: 'bold',

    color: '#94713A',

    textAlign: 'center'

  },

  heroText: {

    fontSize: 16,

    color: '#555',

    textAlign: 'center',

    marginTop: 18,

    lineHeight: 25

  },

  verse: {

    fontSize: 17,

    color: '#94713A',

    fontStyle: 'italic',

    textAlign: 'center',

    marginTop: 25

  },

  reference: {

    textAlign: 'center',

    color: '#94713A',

    marginTop: 10

  },

  heading: {

    fontSize: 24,

    fontWeight: 'bold',

    color: '#94713A',

    marginTop: 35,

    marginBottom: 15

  },

  description: {

    fontSize: 17,

    color: '#555',

    lineHeight: 27,

    marginTop: 12

  },

  button: {

    backgroundColor: '#C6A15B',

    padding: 18,

    borderRadius: 14,

    marginBottom: 12

  },

  buttonText: {

    color: '#FFFFFF',

    fontSize: 18,

    fontWeight: 'bold',

    textAlign: 'center'

  },

  footer: {

    textAlign: 'center',

    color: '#A4864C',

    marginTop: 35,

    marginBottom: 30,

    lineHeight: 25

  }

});
