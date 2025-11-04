import React, { JSX } from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from 'react-native';

export default function AboutScreen(): JSX.Element {
  const contactEmail = 'info@empoweringthenation.co.za';
  const contactPhone = '011 123 4567';

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${contactEmail}`);
  };

  const handlePhonePress = () => {
    Linking.openURL(`tel:${contactPhone}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>About Empowering the Nation</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.text}>
          Empowering the Nation is a non-profit initiative dedicated to providing 
          free technology education and skills development to underserved communities. 
          We believe that access to quality education is the key to breaking the cycle 
          of poverty and building a prosperous nation.
        </Text>

        <Text style={styles.sectionTitle}>What We Do</Text>
        <Text style={styles.text}>
          • Provide free coding and technology courses{'\n'}
          • Offer career guidance and mentorship{'\n'}
          • Connect graduates with job opportunities{'\n'}
          • Build community tech hubs{'\n'}
          • Promote digital literacy nationwide
        </Text>

        <Text style={styles.sectionTitle}>Our Impact</Text>
        <Text style={styles.text}>
          Since our founding, we have trained over 10,000 students, 
          with 75% of our graduates finding employment in the tech industry 
          or starting their own businesses.
        </Text>

        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          
          <TouchableOpacity style={styles.contactItem} onPress={handlePhonePress}>
            <Text style={styles.contactIcon}>📞</Text>
            <View>
              <Text style={styles.contactLabel}>Phone</Text>
              <Text style={styles.contactValue}>{contactPhone}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
            <Text style={styles.contactIcon}>✉️</Text>
            <View>
              <Text style={styles.contactLabel}>Email</Text>
              <Text style={styles.contactValue}>{contactEmail}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.contactItem}>
            <Text style={styles.contactIcon}>🕒</Text>
            <View>
              <Text style={styles.contactLabel}>Business Hours</Text>
              <Text style={styles.contactValue}>
                Monday - Friday: 8:00 AM - 5:00 PM{'\n'}
                Saturday: 9:00 AM - 1:00 PM
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Our Locations</Text>
          
          <View style={styles.locationItem}>
            <Text style={styles.locationIcon}>📍</Text>
            <View>
              <Text style={styles.locationName}>Johannesburg CBD</Text>
              <Text style={styles.locationAddress}>123 Main Street{'\n'}Johannesburg, 2000</Text>
            </View>
          </View>

          <View style={styles.locationItem}>
            <Text style={styles.locationIcon}>📍</Text>
            <View>
              <Text style={styles.locationName}>Sandton Branch</Text>
              <Text style={styles.locationAddress}>45 High Street{'\n'}Sandton, 2146</Text>
            </View>
          </View>

          <View style={styles.locationItem}>
            <Text style={styles.locationIcon}>📍</Text>
            <View>
              <Text style={styles.locationName}>Soweto Centre</Text>
              <Text style={styles.locationAddress}>67 Vilakazi Street{'\n'}Orlando, Soweto, 1804</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#2c5530',
    padding: 25,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c5530',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#334155',
    marginBottom: 15,
  },
  contactSection: {
    marginTop: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  contactIcon: {
    fontSize: 20,
    marginRight: 15,
    width: 30,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 15,
    width: 30,
  },
  locationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 4,
  },
  locationAddress: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
});