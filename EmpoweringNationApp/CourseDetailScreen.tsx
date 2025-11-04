import React, { JSX } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';

type CourseDetailScreenRouteProp = RouteProp<{ CourseDetail: { courseId: string } }, 'CourseDetail'>;

interface Props {
  route: CourseDetailScreenRouteProp;
}

interface Course {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  category: '6-month' | '6-week';
  fullDescription?: string;
  benefits?: string[];
  content?: string[];
}

const courses: Course[] = [
  // 6-Month Courses
  {
    id: '1',
    name: 'First Aid',
    duration: '6 Months',
    price: 'R1,200',
    description: 'Comprehensive first aid awareness and basic life support training for emergency situations.',
    category: '6-month',
    fullDescription: 'To provide first aid awareness and basic life support training for emergency situations in domestic and professional environments. This comprehensive course covers essential life-saving techniques and emergency response procedures that can make a difference in critical situations.',
    benefits: [
      'Internationally recognized certification',
      'Practical hands-on training',
      'Experienced certified instructors',
      'Small class sizes for personalized attention',
      'Job placement assistance after completion'
    ],
    content: [
      'Wounds and bleeding management',
      'Burns and fractures treatment',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)',
      'Respiratory distress management (Choking, blocked airway)',
      'Basic life support techniques',
      'Emergency response procedures'
    ]
  },
  {
    id: '2',
    name: 'Sewing',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Professional alterations and garment creation training for fashion and textile skills.',
    category: '6-month',
    fullDescription: 'Comprehensive sewing and garment construction training for professional alterations and fashion design. Learn from industry experts and build a portfolio of your work. Perfect for starting a small business or enhancing domestic skills.',
    benefits: [
      'Professional certification',
      'Hands-on practical training',
      'Industry-standard equipment',
      'Portfolio development',
      'Business startup guidance'
    ],
    content: [
      'Basic sewing machine operation',
      'Fabric selection and handling',
      'Garment alteration techniques',
      'Pattern making and cutting',
      'Professional finishing methods',
      'Custom clothing creation',
      'Business management basics'
    ]
  },
  {
    id: '3',
    name: 'Landscaping',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Complete landscaping services training for both new and established garden projects.',
    category: '6-month',
    fullDescription: 'Professional landscaping training covering design, installation, and maintenance of residential and commercial gardens. Transform outdoor spaces into beautiful, functional areas that enhance property value and quality of life.',
    benefits: [
      'Industry-recognized certification',
      'Practical garden projects',
      'Equipment operation training',
      'Business development support',
      'Job placement assistance'
    ],
    content: [
      'Garden design principles',
      'Plant selection and care',
      'Soil preparation and analysis',
      'Irrigation system installation',
      'Hardscaping techniques',
      'Garden maintenance',
      'Sustainable landscaping'
    ]
  },
  {
    id: '4',
    name: 'Life Skills',
    duration: '6 Months',
    price: 'R1,500',
    description: 'Essential life navigation skills including financial literacy and personal development.',
    category: '6-month',
    fullDescription: 'Comprehensive life skills training focusing on personal development, financial literacy, and career readiness. Build confidence and capability for personal and professional success in today\'s challenging environment.',
    benefits: [
      'Personal development coaching',
      'Financial management skills',
      'Career readiness training',
      'Communication skills enhancement',
      'Ongoing mentorship'
    ],
    content: [
      'Financial literacy and budgeting',
      'Effective communication skills',
      'Time management techniques',
      'Career planning and development',
      'Personal goal setting',
      'Problem-solving strategies',
      'Health and wellness basics'
    ]
  },
  // 6-Week Courses
  {
    id: '5',
    name: 'Child Minding',
    duration: '6 Weeks',
    price: 'R1,500',
    description: 'Professional child and baby care training for safe and educational childcare services.',
    category: '6-week',
    fullDescription: 'Professional child and baby care training focusing on safety, development, and educational activities. Gain the skills needed for professional childcare services or to enhance your capabilities as a domestic worker.',
    benefits: [
      'Childcare certification',
      'First aid for children',
      'Age-appropriate activity planning',
      'Safety and emergency training',
      'Reference letter upon completion'
    ],
    content: [
      'Child development stages',
      'Safety and childproofing',
      'Nutrition and meal planning',
      'Educational activities',
      'Behavior management',
      'Emergency procedures',
      'Professional ethics'
    ]
  },
  {
    id: '6',
    name: 'Cooking',
    duration: '6 Weeks',
    price: 'R1,500',
    description: 'Culinary skills training for preparing nutritious and delicious family meals.',
    category: '6-week',
    fullDescription: 'Practical cooking training focusing on nutritious meal preparation, food safety, and culinary techniques. Master the art of creating delicious, healthy meals for families while learning essential kitchen management skills.',
    benefits: [
      'Practical cooking skills',
      'Nutrition knowledge',
      'Food safety certification',
      'Recipe development',
      'Meal planning techniques'
    ],
    content: [
      'Basic cooking techniques',
      'Nutrition fundamentals',
      'Food safety and hygiene',
      'Meal planning and budgeting',
      'South African cuisine',
      'Baking basics',
      'Special dietary needs'
    ]
  },
  {
    id: '7',
    name: 'Garden Maintenance',
    duration: '6 Weeks',
    price: 'R1,500',
    description: 'Essential gardening skills for maintaining beautiful and healthy domestic gardens.',
    category: '6-week',
    fullDescription: 'Focused garden maintenance training covering essential skills for residential garden care and upkeep. Learn to create and maintain beautiful outdoor spaces with professional techniques that keep gardens thriving throughout the seasons.',
    benefits: [
      'Practical gardening skills',
      'Equipment operation training',
      'Plant care knowledge',
      'Seasonal maintenance planning',
      'Certificate of completion'
    ],
    content: [
      'Basic garden tools and equipment',
      'Lawn care and maintenance',
      'Pruning and trimming techniques',
      'Weed and pest control',
      'Seasonal garden tasks',
      'Water conservation methods',
      'Plant health monitoring'
    ]
  },
];

export default function CourseDetailScreen({ route }: Props): JSX.Element {
  const navigation = useNavigation();
  const { courseId } = route.params;
  
  const course = courses.find(c => c.id === courseId);

  const handleGetQuote = () => {
    navigation.navigate('GetQuote' as never);
  };

  if (!course) {
    return (
      <View style={styles.container}>
        <Text>Course not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.courseName}>{course.name}</Text>
        <Text style={styles.courseDescription}>{course.description}</Text>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.courseInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Duration:</Text>
            <Text style={styles.infoValue}>{course.duration}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Price:</Text>
            <Text style={styles.priceValue}>{course.price}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Category:</Text>
            <Text style={styles.infoValue}>
              {course.category === '6-month' ? '6-Month Professional Course' : '6-Week Short Course'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Description</Text>
          <Text style={styles.sectionText}>{course.fullDescription}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You'll Learn</Text>
          {course.content?.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Benefits</Text>
          {course.benefits?.map((benefit, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.listText}>{benefit}</Text>
            </View>
          ))}
        </View>

        {/* Get Quote Button */}
        <TouchableOpacity 
          style={styles.getQuoteButton}
          onPress={handleGetQuote}
        >
          <Text style={styles.getQuoteButtonText}>Get Quote for This Course</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back to Courses</Text>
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
  header: {
    backgroundColor: '#2c5530',
    padding: 25,
  },
  courseName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 16,
    color: 'white',
    lineHeight: 22,
  },
  detailsContainer: {
    padding: 20,
  },
  courseInfo: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  infoValue: {
    fontSize: 16,
    color: '#2c5530',
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#334155',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingLeft: 5,
  },
  bullet: {
    fontSize: 16,
    color: '#f59e0b',
    marginRight: 10,
    fontWeight: 'bold',
  },
  listText: {
    fontSize: 16,
    color: '#334155',
    lineHeight: 22,
    flex: 1,
  },
  getQuoteButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  getQuoteButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#2c5530',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});