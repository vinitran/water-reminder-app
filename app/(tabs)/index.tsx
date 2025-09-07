import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Droplets, Plus, Target, Award } from 'lucide-react-native';
import { useWaterStore } from '@/stores/water-store';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const { dailyIntake, dailyGoal, addWater, loadData } = useWaterStore();
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualAmount, setManualAmount] = useState('');
  const [progressAnimation] = useState(new Animated.Value(0));
  const [celebrationAnimation] = useState(new Animated.Value(0));

  const progress = Math.min(dailyIntake / dailyGoal, 1);
  const remaining = Math.max(dailyGoal - dailyIntake, 0);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    Animated.timing(progressAnimation, {
      toValue: progress,
      duration: 800,
      useNativeDriver: false,
    }).start();

    if (progress >= 1) {
      Animated.sequence([
        Animated.timing(celebrationAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(celebrationAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [progress]);

  const handleQuickAdd = (amount: number) => {
    addWater(amount);
  };

  const handleManualAdd = () => {
    const amount = parseInt(manualAmount);
    if (amount && amount > 0 && amount <= 2000) {
      addWater(amount);
      setManualAmount('');
      setShowManualInput(false);
    } else {
      Alert.alert('Lỗi', 'Vui lòng nhập số lượng hợp lệ (1-2000ml)');
    }
  };

  const CircularProgress = () => {
    const size = 200;
    const strokeWidth = 12;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    return (
      <View style={styles.progressContainer}>
        <Animated.View
          style={[
            styles.celebrationOverlay,
            {
              opacity: celebrationAnimation,
              transform: [
                {
                  scale: celebrationAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.1],
                  }),
                },
              ],
            },
          ]}
        >
          <Award size={40} color="#FFD700" />
        </Animated.View>
        
        <View style={styles.progressCircle}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                height: progressAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, size],
                }),
              },
            ]}
          />
          <View style={styles.progressContent}>
            <Droplets size={32} color="#007AFF" />
            <Text style={styles.progressText}>
              {dailyIntake}ml
            </Text>
            <Text style={styles.progressSubtext}>
              / {dailyGoal}ml
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#E3F2FD', '#FFFFFF']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>Chào bạn! 👋</Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('vi-VN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>
        </View>

        <CircularProgress />

        <View style={styles.motivationCard}>
          <Target size={20} color="#007AFF" />
          <Text style={styles.motivationText}>
            {remaining > 0
              ? `Bạn còn ${remaining}ml để hoàn thành mục tiêu hôm nay!`
              : '🎉 Chúc mừng! Bạn đã hoàn thành mục tiêu hôm nay!'
            }
          </Text>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Thêm nhanh</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.quickButton}
              onPress={() => handleQuickAdd(200)}
            >
              <Droplets size={24} color="#007AFF" />
              <Text style={styles.quickButtonText}>200ml</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickButton}
              onPress={() => handleQuickAdd(500)}
            >
              <Droplets size={24} color="#007AFF" />
              <Text style={styles.quickButtonText}>500ml</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickButton, styles.manualButton]}
              onPress={() => setShowManualInput(true)}
            >
              <Plus size={24} color="#FFFFFF" />
              <Text style={[styles.quickButtonText, styles.manualButtonText]}>
                Nhập tay
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Modal
          visible={showManualInput}
          transparent
          animationType="fade"
          onRequestClose={() => setShowManualInput(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Nhập lượng nước</Text>
              <TextInput
                style={styles.input}
                value={manualAmount}
                onChangeText={setManualAmount}
                placeholder="Nhập số ml..."
                keyboardType="numeric"
                autoFocus
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowManualInput(false)}
                >
                  <Text style={styles.cancelButtonText}>Hủy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={handleManualAdd}
                >
                  <Text style={styles.confirmButtonText}>Thêm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#8E8E93',
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 30,
    position: 'relative',
  },
  celebrationOverlay: {
    position: 'absolute',
    top: -20,
    zIndex: 10,
  },
  progressCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#007AFF',
    opacity: 0.1,
  },
  progressContent: {
    alignItems: 'center',
    zIndex: 2,
  },
  progressText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  progressSubtext: {
    fontSize: 16,
    color: '#8E8E93',
  },
  motivationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  motivationText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#1D1D1F',
    lineHeight: 20,
  },
  quickActions: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  manualButton: {
    backgroundColor: '#007AFF',
  },
  quickButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginTop: 8,
  },
  manualButtonText: {
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    minWidth: 300,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1D1D1F',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    marginRight: 8,
    backgroundColor: '#F2F2F7',
  },
  confirmButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    marginLeft: 8,
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  confirmButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});