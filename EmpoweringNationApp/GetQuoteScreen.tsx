import React, { JSX, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';

interface Course {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export default function GetQuoteScreen(): JSX.Element {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionData, setSubmissionData] = useState<any>(null);
  
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: 'First Aid (6-Month)', price: 1500, selected: false },
    { id: '2', name: 'Sewing (6-Month)', price: 1500, selected: false },
    { id: '3', name: 'Landscaping (6-Month)', price: 1500, selected: false },
    { id: '4', name: 'Life Skills (6-Month)', price: 1500, selected: false },
    { id: '5', name: 'Child Minding (6-Week)', price: 750, selected: false },
    { id: '6', name: 'Cooking (6-Week)', price: 750, selected: false },
    { id: '7', name: 'Garden Maintenance (6-Week)', price: 750, selected: false },
  ]);

  const toggleCourse = (courseId: string) => {
    setCourses(courses.map(course => 
      course.id === courseId ? { ...course, selected: !course.selected } : course
    ));
  };

  const calculateTotal = () => {
    const selectedCourses = courses.filter(course => course.selected);
    const subtotal = selectedCourses.reduce((sum, course) => sum + course.price, 0);
    
    // Discount structure: 0% for 1 course, 5% for 2-3 courses, 15% for 4+ courses
    let discountRate = 0;
    if (selectedCourses.length === 1) discountRate = 0.05;
    else if (selectedCourses.length >= 2 && selectedCourses.length <= 3) discountRate = 0.10;
    else if (selectedCourses.length >= 4) discountRate = 0.15;
    
    const discount = subtotal * discountRate;
    const vat = (subtotal - discount) * 0.15;
    const total = subtotal - discount + vat;
    
    return { 
      subtotal, 
      discount, 
      vat, 
      total, 
      selectedCount: selectedCourses.length,
      discountRate: discountRate * 100,
      selectedCourses: selectedCourses.map(c => c.name)
    };
  };

  const handleSubmit = () => {
    const quoteData = calculateTotal();
    
    if (quoteData.selectedCount === 0) {
      Alert.alert('Selection Required', 'Please select at least one course to get a quote.');
      return;
    }

    if (!name.trim()) {
      Alert.alert('Information Required', 'Please enter your full name.');
      return;
    }

    if (!phone.trim()) {
      Alert.alert('Information Required', 'Please enter your phone number.');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Information Required', 'Please enter your email address.');
      return;
    }

    // Set submission data and show success
    setSubmissionData({
      name,
      phone,
      email,
      ...quoteData
    });
    setIsSubmitted(true);

    // Show success alert
    Alert.alert(
      '✅ Quote Request Submitted Successfully!',
      `Thank you ${name}! Your quote request has been received.\n\nWe will contact you at ${phone} or ${email} within 24 hours to provide your formal invoice and discuss next steps.`,
      [{ text: 'OK', onPress: () => console.log('OK Pressed') }]
    );

    // Optional: Reset form after submission
    setTimeout(() => {
      // Reset form
      setName('');
      setPhone('');
      setEmail('');
      setCourses(courses.map(course => ({ ...course, selected: false })));
      setIsSubmitted(false);
    }, 5000);
  };

  const { subtotal, discount, vat, total, selectedCount, discountRate } = calculateTotal();

  if (isSubmitted && submissionData) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Quote Request Submitted!</Text>
          <Text style={styles.successText}>
            Thank you <Text style={styles.highlight}>{submissionData.name}</Text>! Your quote request has been received.
          </Text>
          
          <View style={styles.successDetails}>
            <Text style={styles.detailsTitle}>Quote Summary:</Text>
            <View style={styles.detailRow}>
              <Text>Selected Courses:</Text>
              <Text style={styles.detailValue}>{submissionData.selectedCount}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text>Subtotal:</Text>
              <Text style={styles.detailValue}>R{submissionData.subtotal.toFixed(2)}</Text>
            </View>
            {submissionData.discount > 0 && (
              <View style={styles.detailRow}>
                <Text>Discount ({submissionData.discountRate}%):</Text>
                <Text style={styles.detailValue}>-R{submissionData.discount.toFixed(2)}</Text>
              </View>
            )}
            <View style={styles.detailRow}>
              <Text>VAT (15%):</Text>
              <Text style={styles.detailValue}>R{submissionData.vat.toFixed(2)}</Text>
            </View>
            <View style={[styles.detailRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalValue}>R{submissionData.total.toFixed(2)}</Text>
            </View>
          </View>

          <Text style={styles.contactInfo}>
            Our consultant will contact you at {'\n'}
            <Text style={styles.highlight}>{submissionData.phone}</Text> or {'\n'}
            <Text style={styles.highlight}>{submissionData.email}</Text>{'\n\n'}
            within 24 hours to provide your formal invoice and discuss next steps.
          </Text>

          <TouchableOpacity 
            style={styles.newQuoteButton}
            onPress={() => setIsSubmitted(false)}
          >
            <Text style={styles.newQuoteButtonText}>Request Another Quote</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Get Your Course Quote</Text>
      <Text style={styles.subtitle}>
        Select your desired courses and get an instant discounted quote with our special bundle pricing.
      </Text>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email address"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.sectionTitle}>Select Courses</Text>
        <Text style={styles.sectionSubtitle}>Choose one or more courses to see applicable discounts</Text>

        <View style={styles.coursesList}>
          {courses.map(course => (
            <TouchableOpacity
              key={course.id}
              style={[
                styles.courseItem,
                course.selected && styles.courseItemSelected
              ]}
              onPress={() => toggleCourse(course.id)}
            >
              <View style={styles.courseInfo}>
                <Text style={[
                  styles.courseName,
                  course.selected && styles.courseNameSelected
                ]}>
                  {course.name}
                </Text>
                <Text style={styles.coursePrice}>R{course.price}</Text>
              </View>
              <View style={[
                styles.checkbox,
                course.selected && styles.checkboxSelected
              ]}>
                {course.selected && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.quoteSummary}>
          <Text style={styles.summaryTitle}>Quote Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal ({selectedCount} courses):</Text>
            <Text style={styles.summaryValue}>R{subtotal.toFixed(2)}</Text>
          </View>
          
          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount ({discountRate}%):</Text>
              <Text style={[styles.summaryValue, styles.discountText]}>-R{discount.toFixed(2)}</Text>
            </View>
          )}
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>VAT (15%):</Text>
            <Text style={styles.summaryValue}>R{vat.toFixed(2)}</Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount Due:</Text>
            <Text style={styles.totalValue}>R{total.toFixed(2)}</Text>
          </View>

          {selectedCount > 0 && (
            <Text style={styles.discountNote}>
              {selectedCount === 1 ? '🎉 You qualify for a 5% discount on your first course!' :
               selectedCount <= 3 ? `🎉 You qualify for our ${discountRate}% bundle discount!` :
               `🎉 You qualify for our maximum ${discountRate}% bundle discount!`}
            </Text>
          )}
        </View>

        <TouchableOpacity 
          style={[
            styles.submitButton,
            selectedCount === 0 && styles.submitButtonDisabled
          ]} 
          onPress={handleSubmit}
          disabled={selectedCount === 0}
        >
          <Text style={styles.submitButtonText}>
            {selectedCount === 0 ? 'Select Courses to Continue' : 'Submit Quote Request'}
          </Text>
        </TouchableOpacity>

        {selectedCount === 0 && (
          <Text style={styles.helperText}>
            Please select at least one course to get a quote
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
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
    marginBottom: 30,
    lineHeight: 22,
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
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
  sectionSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f8fafc',
  },
  coursesList: {
    marginBottom: 20,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  courseItemSelected: {
    backgroundColor: '#f0f9ff',
    borderColor: '#2c5530',
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#334155',
    marginBottom: 4,
  },
  courseNameSelected: {
    color: '#2c5530',
    fontWeight: '600',
  },
  coursePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#2c5530',
    borderColor: '#2c5530',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  quoteSummary: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#334155',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#334155',
  },
  discountText: {
    color: '#059669',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#cbd5e1',
    paddingTop: 10,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c5530',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c5530',
  },
  discountNote: {
    marginTop: 10,
    color: '#059669',
    fontWeight: '500',
    textAlign: 'center',
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: '#2c5530',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#cbd5e1',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  helperText: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 10,
    fontSize: 14,
  },
  // Success Screen Styles
  successContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  successIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 15,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#2c5530',
  },
  successDetails: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 15,
    width: '100%',
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c5530',
    marginBottom: 15,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailValue: {
    fontWeight: '600',
    color: '#334155',
  },
  contactInfo: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 25,
  },
  newQuoteButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  newQuoteButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});