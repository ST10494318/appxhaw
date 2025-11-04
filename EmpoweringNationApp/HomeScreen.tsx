import React, { JSX } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen(): JSX.Element {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Empowering Skills, Building Futures</Text>
        <Text style={styles.heroSubtitle}>
          Professional training programs for domestic workers and gardeners to enhance their skills and career opportunities.
        </Text>
        <TouchableOpacity 
          style={styles.heroButton}
          onPress={() => navigation.navigate('GetQuote' as never)}
        >
          <Text style={styles.heroButtonText}>Get Started Today</Text>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Our Mission</Text>
        <Text style={styles.sectionText}>
          Empowering the Nation was established in 2022 with a vision to transform lives through skills development and professional training.
        </Text>
        <Text style={styles.sectionText}>
          We provide comprehensive training programs designed specifically for domestic workers and gardeners, empowering them with sustainable skills that lead to better employment opportunities and higher income potential. Our initiative, supported by President Bashkin's skills development program, focuses on creating capable professionals who can offer enhanced services to households across Johannesburg.
        </Text>
      </View>

      {/* Course Categories */}
      <View style={[styles.section, styles.coursesSection]}>
        <Text style={styles.sectionTitle}>Our Training Programs</Text>
        <Text style={styles.sectionSubtitle}>
          Choose from our comprehensive course offerings designed to meet your professional development needs.
        </Text>

        {/* 6-Month Courses Card */}
        <TouchableOpacity 
          style={styles.courseCard}
          onPress={() => navigation.navigate('Courses' as never)}
        >
          <View style={styles.courseIcon}>
            <Text style={styles.courseIconText}>📚</Text>
          </View>
          <View style={styles.courseContent}>
            <Text style={styles.courseDuration}>6 Months</Text>
            <Text style={styles.courseCardTitle}>Professional Certification</Text>
            <Text style={styles.courseCardText}>
              Comprehensive training programs for career advancement and professional certification.
            </Text>
          </View>
        </TouchableOpacity>

        {/* 6-Week Courses Card */}
        <TouchableOpacity 
          style={styles.courseCard}
          onPress={() => navigation.navigate('Courses' as never)}
        >
          <View style={styles.courseIcon}>
            <Text style={styles.courseIconText}>⚡</Text>
          </View>
          <View style={styles.courseContent}>
            <Text style={styles.courseDuration}>6 Weeks</Text>
            <Text style={styles.courseCardTitle}>Short Courses</Text>
            <Text style={styles.courseCardText}>
              Focused skill development programs for quick learning and immediate application.
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  hero: {
    backgroundColor: '#2c5530',
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  heroButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  heroButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    padding: 25,
  },
  coursesSection: {
    backgroundColor: '#f8fafc',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 15,
    textAlign: 'center',
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#334155',
    marginBottom: 15,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseIcon: {
    width: 60,
    height: 60,
    backgroundColor: '#e2e8f0',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  courseIconText: {
    fontSize: 24,
  },
  courseContent: {
    flex: 1,
  },
  courseDuration: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  courseCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 8,
  },
  courseCardText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
});