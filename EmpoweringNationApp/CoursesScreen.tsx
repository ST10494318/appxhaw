import React, { JSX, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface Course {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  category: '6-month' | '6-week';
}

const courses: Course[] = [
  // 6-Month Courses
  {
    id: '1',
    name: 'First Aid',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Comprehensive first aid awareness and basic life support training for emergency situations.',
    category: '6-month'
  },
  {
    id: '2',
    name: 'Sewing',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Professional alterations and garment creation training for fashion and textile skills.',
    category: '6-month'
  },
  {
    id: '3',
    name: 'Landscaping',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Complete landscaping services training for both new and established garden projects.',
    category: '6-month'
  },
  {
    id: '4',
    name: 'Life Skills',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Essential life navigation skills including financial literacy and personal development.',
    category: '6-month'
  },
  // 6-Week Courses
  {
    id: '5',
    name: 'Child Minding',
    duration: '6 Weeks',
    price: 'R750',
    description: 'Professional child and baby care training for safe and educational childcare services.',
    category: '6-week'
  },
  {
    id: '6',
    name: 'Cooking',
    duration: '6 Weeks',
    price: 'R750',
    description: 'Culinary skills training for preparing nutritious and delicious family meals.',
    category: '6-week'
  },
  {
    id: '7',
    name: 'Garden Maintenance',
    duration: '6 Weeks',
    price: 'R750',
    description: 'Essential gardening skills for maintaining beautiful and healthy domestic gardens.',
    category: '6-week'
  },
];

export default function CoursesScreen(): JSX.Element {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | '6-month' | '6-week'>('all');

  const filteredCourses = courses.filter(course => 
    selectedCategory === 'all' || course.category === selectedCategory
  );

  const handleCoursePress = (course: Course) => {
    navigation.navigate('CourseDetail' as never, { courseId: course.id } as never);
  };

  const renderCourseItem = ({ item }: { item: Course }) => (
    <TouchableOpacity 
      style={styles.courseItem}
      onPress={() => handleCoursePress(item)}
    >
      <View style={styles.courseHeader}>
        <Text style={styles.courseDuration}>{item.duration}</Text>
        <Text style={styles.coursePrice}>{item.price}</Text>
      </View>
      <Text style={styles.courseName}>{item.name}</Text>
      <Text style={styles.courseDescription}>{item.description}</Text>
      <View style={styles.detailsButton}>
        <Text style={styles.detailsButtonText}>View Full Course Details →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Our Courses</Text>
      <Text style={styles.subtitle}>
        Professional training programs designed for career advancement
      </Text>

      {/* Category Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
        <TouchableOpacity 
          style={[styles.categoryButton, selectedCategory === 'all' && styles.categoryButtonActive]}
          onPress={() => setSelectedCategory('all')}
        >
          <Text style={[styles.categoryText, selectedCategory === 'all' && styles.categoryTextActive]}>
            All Courses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.categoryButton, selectedCategory === '6-month' && styles.categoryButtonActive]}
          onPress={() => setSelectedCategory('6-month')}
        >
          <Text style={[styles.categoryText, selectedCategory === '6-month' && styles.categoryTextActive]}>
            6-Month Courses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.categoryButton, selectedCategory === '6-week' && styles.categoryButtonActive]}
          onPress={() => setSelectedCategory('6-week')}
        >
          <Text style={[styles.categoryText, selectedCategory === '6-week' && styles.categoryTextActive]}>
            6-Week Courses
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Courses List */}
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={renderCourseItem}
        showsVerticalScrollIndicator={false}
        style={styles.coursesList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c5530',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryButtonActive: {
    backgroundColor: '#2c5530',
    borderColor: '#2c5530',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#334155',
  },
  categoryTextActive: {
    color: 'white',
  },
  coursesList: {
    flex: 1,
  },
  courseItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  courseDuration: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '500',
  },
  coursePrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  courseName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 8,
  },
  courseDescription: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    marginBottom: 15,
  },
  detailsButton: {
    backgroundColor: '#2c5530',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  detailsButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});