import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  Settings,
  Crown,
  Target,
  Scale,
  Bell,
  Palette,
  Info,
  ChevronRight,
} from 'lucide-react-native';
import { useWaterStore } from '@/stores/water-store';

export default function ProfileScreen() {
  const { profile, updateProfile, resetDaily } = useWaterStore();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editWeight, setEditWeight] = useState(profile.weight.toString());
  const [editGoal, setEditGoal] = useState(profile.dailyGoal.toString());

  const handleSaveProfile = () => {
    const weight = parseInt(editWeight);
    const goal = parseInt(editGoal);
    
    if (!editName.trim() || weight <= 0 || goal <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập thông tin hợp lệ');
      return;
    }
    
    updateProfile({
      name: editName.trim(),
      weight,
      dailyGoal: goal,
    });
    
    setShowEditModal(false);
    Alert.alert('Thành công', 'Đã cập nhật thông tin cá nhân');
  };

  const handleResetDaily = () => {
    Alert.alert(
      'Xác nhận',
      'Bạn có muốn đặt lại lượng nước đã uống hôm nay về 0?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đặt lại',
          style: 'destructive',
          onPress: () => {
            resetDaily();
            Alert.alert('Thành công', 'Đã đặt lại lượng nước hôm nay');
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      icon: Target,
      title: 'Mục tiêu cá nhân',
      subtitle: `${profile.dailyGoal}ml/ngày`,
      onPress: () => setShowEditModal(true),
    },
    {
      icon: Bell,
      title: 'Cài đặt thông báo',
      subtitle: 'Quản lý nhắc nhở',
      onPress: () => Alert.alert('Thông báo', 'Tính năng đang phát triển'),
    },
    {
      icon: Palette,
      title: 'Giao diện',
      subtitle: 'Tùy chỉnh theme',
      onPress: () => Alert.alert('Giao diện', 'Tính năng đang phát triển'),
    },
    {
      icon: Info,
      title: 'Về ứng dụng',
      subtitle: 'Phiên bản 1.0.0',
      onPress: () => Alert.alert('Về ứng dụng', 'Water Reminder v1.0.0\nỨng dụng nhắc nhở uống nước'),
    },
  ];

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
            <Crown size={40} color="#FFFFFF" />
            <Text style={styles.premiumTitle}>Nâng cấp Premium</Text>
            <Text style={styles.premiumSubtitle}>
              Khỏe mạnh hơn mỗi ngày
            </Text>
          </LinearGradient>
          
          <View style={styles.premiumBody}>
            <View style={styles.premiumFeatures}>
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>🧠</Text>
                <Text style={styles.featureText}>Nhắc nhở thông minh theo thói quen & thời tiết</Text>
              </View>
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>📊</Text>
                <Text style={styles.featureText}>Biểu đồ chi tiết theo tuần/tháng</Text>
              </View>
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>📱</Text>
                <Text style={styles.featureText}>Widget màn hình chính</Text>
              </View>
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>🎨</Text>
                <Text style={styles.featureText}>Theme cao cấp không giới hạn</Text>
              </View>
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>⏰</Text>
                <Text style={styles.featureText}>Nhắc nhở không giới hạn</Text>
              </View>
            </View>
            
            <View style={styles.pricingOptions}>
              <TouchableOpacity style={styles.pricingOption}>
                <View style={styles.pricingInfo}>
                  <Text style={styles.pricingPeriod}>Hàng tháng</Text>
                  <Text style={styles.pricingPrice}>49.000đ/tháng</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.pricingOption, styles.recommendedOption]}>
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>Tiết kiệm 40%</Text>
                </View>
                <View style={styles.pricingInfo}>
                  <Text style={styles.pricingPeriod}>Hàng năm</Text>
                  <Text style={styles.pricingPrice}>349.000đ/năm</Text>
                  <Text style={styles.pricingNote}>~29.000đ/tháng</Text>
                </View>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>Bắt đầu dùng thử miễn phí</Text>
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
          <Text style={styles.title}>Cá nhân</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#007AFF', '#4A90E2']}
                style={styles.avatar}
              >
                <User size={32} color="#FFFFFF" />
              </LinearGradient>
            </View>
            
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <View style={styles.profileStats}>
                <View style={styles.statItem}>
                  <Scale size={16} color="#8E8E93" />
                  <Text style={styles.statText}>{profile.weight}kg</Text>
                </View>
                <View style={styles.statItem}>
                  <Target size={16} color="#8E8E93" />
                  <Text style={styles.statText}>{profile.dailyGoal}ml/ngày</Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setShowEditModal(true)}
            >
              <Settings size={20} color="#007AFF" />
            </TouchableOpacity>
          </View>

          {!profile.isPremium && (
            <TouchableOpacity
              style={styles.premiumCard}
              onPress={() => setShowPremiumModal(true)}
            >
              <LinearGradient
                colors={['#FFD700', '#FFA500']}
                style={styles.premiumGradient}
              >
                <Crown size={24} color="#FFFFFF" />
                <View style={styles.premiumCardContent}>
                  <Text style={styles.premiumCardTitle}>Nâng cấp Premium</Text>
                  <Text style={styles.premiumCardSubtitle}>
                    Mở khóa tất cả tính năng cao cấp
                  </Text>
                </View>
                <ChevronRight size={20} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          )}

          <View style={styles.menuSection}>
            {menuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.menuItem}
                  onPress={item.onPress}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIconContainer}>
                      <IconComponent size={20} color="#007AFF" />
                    </View>
                    <View style={styles.menuItemContent}>
                      <Text style={styles.menuItemTitle}>{item.title}</Text>
                      <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <ChevronRight size={16} color="#C7C7CC" />
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleResetDaily}
          >
            <Text style={styles.resetButtonText}>Đặt lại lượng nước hôm nay</Text>
          </TouchableOpacity>
        </ScrollView>

        <Modal
          visible={showEditModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowEditModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Chỉnh sửa thông tin</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Tên</Text>
                <TextInput
                  style={styles.input}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Nhập tên của bạn"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Cân nặng (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={editWeight}
                  onChangeText={setEditWeight}
                  placeholder="Nhập cân nặng"
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Mục tiêu hàng ngày (ml)</Text>
                <TextInput
                  style={styles.input}
                  value={editGoal}
                  onChangeText={setEditGoal}
                  placeholder="Nhập mục tiêu"
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowEditModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Hủy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={handleSaveProfile}
                >
                  <Text style={styles.confirmButtonText}>Lưu</Text>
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
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 8,
  },
  profileStats: {
    flexDirection: 'row',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 4,
  },
  editButton: {
    padding: 8,
  },
  premiumCard: {
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  premiumGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  premiumCardContent: {
    flex: 1,
    marginLeft: 12,
  },
  premiumCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  premiumCardSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1D1D1F',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  resetButton: {
    backgroundColor: '#FF3B30',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  resetButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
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
    minWidth: 320,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1D1D1F',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1D1D1F',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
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
    maxWidth: 380,
    maxHeight: '90%',
  },
  premiumHeader: {
    padding: 32,
    alignItems: 'center',
  },
  premiumTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  premiumSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  premiumBody: {
    padding: 24,
  },
  premiumFeatures: {
    marginBottom: 24,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
  },
  featureText: {
    flex: 1,
    fontSize: 16,
    color: '#1D1D1F',
    lineHeight: 22,
  },
  pricingOptions: {
    marginBottom: 24,
  },
  pricingOption: {
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    position: 'relative',
  },
  recommendedOption: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  recommendedBadge: {
    position: 'absolute',
    top: -8,
    right: 16,
    backgroundColor: '#007AFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pricingInfo: {
    alignItems: 'center',
  },
  pricingPeriod: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  pricingPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  pricingNote: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  upgradeButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  upgradeButtonText: {
    textAlign: 'center',
    fontSize: 18,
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