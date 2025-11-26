import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Plus, Clock, Crown } from 'lucide-react-native';
import { useWaterStore } from '@/stores/water-store';

export default function RemindersScreen() {
  const { reminders, toggleReminder, addReminder, profile } = useWaterStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [selectedLabel, setSelectedLabel] = useState('');

  const timeOptions = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  const handleAddReminder = () => {
    if (!profile.isPremium && reminders.length >= 5) {
      setShowPremiumModal(true);
      return;
    }
    setShowAddModal(true);
  };

  const confirmAddReminder = () => {
    if (selectedLabel.trim()) {
      addReminder({
        time: selectedTime,
        enabled: true,
        label: selectedLabel.trim(),
      });
      setSelectedLabel('');
      setShowAddModal(false);
    } else {
      Alert.alert('Lỗi', 'Vui lòng nhập nhãn cho nhắc nhở');
    }
  };

  const PremiumModal = () => (
    <Modal
      visible={showPremiumModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowPremiumModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.premiumModalContent}>
          <LinearGradient
            colors={['#FFD700', '#FFA500']}
            style={styles.premiumHeader}
          >
            <Crown size={32} color="#FFFFFF" />
            <Text style={styles.premiumTitle}>Nâng cấp Premium</Text>
          </LinearGradient>
          
          <View style={styles.premiumBody}>
            <Text style={styles.premiumDescription}>
              Để thêm nhiều nhắc nhở hơn, bạn cần nâng cấp lên Premium
            </Text>
            
            <View style={styles.premiumFeatures}>
              <Text style={styles.featureItem}>✨ Nhắc nhở không giới hạn</Text>
              <Text style={styles.featureItem}>📊 Biểu đồ chi tiết</Text>
              <Text style={styles.featureItem}>🎨 Theme cao cấp</Text>
              <Text style={styles.featureItem}>📱 Widget màn hình chính</Text>
            </View>
            
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>Nâng cấp ngay - 49.000đ/tháng</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.cancelPremiumButton}
              onPress={() => setShowPremiumModal(false)}
            >
              <Text style={styles.cancelPremiumText}>Để sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#E3F2FD', '#FFFFFF']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Nhắc nhở uống nước</Text>
          <Text style={styles.subtitle}>
            Thiết lập thời gian nhắc nhở phù hợp với bạn
          </Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {reminders.map((reminder) => (
            <View key={reminder.id} style={styles.reminderCard}>
              <View style={styles.reminderInfo}>
                <View style={styles.timeContainer}>
                  <Clock size={20} color="#007AFF" />
                  <Text style={styles.timeText}>{reminder.time}</Text>
                </View>
                <Text style={styles.labelText}>{reminder.label}</Text>
              </View>
              
              <Switch
                value={reminder.enabled}
                onValueChange={() => toggleReminder(reminder.id)}
                trackColor={{ false: '#E5E5EA', true: '#007AFF' }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddReminder}
          >
            <Plus size={24} color="#007AFF" />
            <Text style={styles.addButtonText}>Thêm nhắc nhở mới</Text>
          </TouchableOpacity>

          {!profile.isPremium && (
            <View style={styles.limitInfo}>
              <Bell size={16} color="#8E8E93" />
              <Text style={styles.limitText}>
                Bạn có thể tạo tối đa 5 nhắc nhở. Nâng cấp Premium để không giới hạn.
              </Text>
            </View>
          )}
        </ScrollView>

        <Modal
          visible={showAddModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowAddModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Thêm nhắc nhở mới</Text>
              
              <Text style={styles.inputLabel}>Thời gian</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.timeSelector}
              >
                {timeOptions.map((time) => (
                  <TouchableOpacity
                    key={time}
                    style={[
                      styles.timeOption,
                      selectedTime === time && styles.selectedTimeOption
                    ]}
                    onPress={() => setSelectedTime(time)}
                  >
                    <Text
                      style={[
                        styles.timeOptionText,
                        selectedTime === time && styles.selectedTimeOptionText
                      ]}
                    >
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              <Text style={styles.inputLabel}>Nhãn</Text>
              <View style={styles.labelOptions}>
                {['Sáng sớm', 'Trước ăn', 'Sau ăn', 'Chiều tối', 'Trước ngủ'].map((label) => (
                  <TouchableOpacity
                    key={label}
                    style={[
                      styles.labelOption,
                      selectedLabel === label && styles.selectedLabelOption
                    ]}
                    onPress={() => setSelectedLabel(label)}
                  >
                    <Text
                      style={[
                        styles.labelOptionText,
                        selectedLabel === label && styles.selectedLabelOptionText
                      ]}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowAddModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Hủy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={confirmAddReminder}
                >
                  <Text style={styles.confirmButtonText}>Thêm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <PremiumModal />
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  reminderInfo: {
    flex: 1,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginLeft: 8,
  },
  labelText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginLeft: 8,
  },
  limitInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  limitText: {
    flex: 1,
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 8,
    lineHeight: 16,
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
    maxHeight: '80%',
    minWidth: 320,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1D1D1F',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 12,
  },
  timeSelector: {
    marginBottom: 24,
  },
  timeOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    marginRight: 8,
  },
  selectedTimeOption: {
    backgroundColor: '#007AFF',
  },
  timeOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  selectedTimeOptionText: {
    color: '#FFFFFF',
  },
  labelOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  labelOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    marginRight: 8,
    marginBottom: 8,
  },
  selectedLabelOption: {
    backgroundColor: '#007AFF',
  },
  labelOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  selectedLabelOptionText: {
    color: '#FFFFFF',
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
  premiumModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    margin: 20,
    overflow: 'hidden',
    maxWidth: 350,
  },
  premiumHeader: {
    padding: 24,
    alignItems: 'center',
  },
  premiumTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  premiumBody: {
    padding: 24,
  },
  premiumDescription: {
    fontSize: 16,
    color: '#1D1D1F',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  premiumFeatures: {
    marginBottom: 24,
  },
  featureItem: {
    fontSize: 16,
    color: '#1D1D1F',
    marginBottom: 8,
    lineHeight: 22,
  },
  upgradeButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  upgradeButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cancelPremiumButton: {
    padding: 12,
  },
  cancelPremiumText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#8E8E93',
  },
});