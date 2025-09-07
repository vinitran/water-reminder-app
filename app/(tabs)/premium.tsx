import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Crown, 
  Star, 
  Check, 
  Zap, 
  BarChart3, 
  Smartphone, 
  Bell,
  Palette,
  Shield
} from 'lucide-react-native';
import { useWaterStore } from '@/stores/water-store';

export default function PremiumScreen() {
  const { profile, updateProfile } = useWaterStore();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  const handleUpgrade = () => {
    Alert.alert(
      'Nâng cấp Premium',
      'Tính năng thanh toán đang được phát triển. Bạn sẽ được nâng cấp miễn phí để trải nghiệm!',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Kích hoạt Premium',
          onPress: () => {
            updateProfile({ isPremium: true });
            Alert.alert('Chúc mừng! 🎉', 'Bạn đã được nâng cấp lên Premium thành công!');
          },
        },
      ]
    );
  };

  const features = [
    {
      icon: Zap,
      title: 'Nhắc nhở thông minh',
      description: 'Tự động điều chỉnh theo thói quen, thời tiết và hoạt động của bạn',
      color: '#FF6B6B',
    },
    {
      icon: BarChart3,
      title: 'Biểu đồ chi tiết',
      description: 'Theo dõi tiến độ theo tuần, tháng với biểu đồ đẹp mắt và chi tiết',
      color: '#4ECDC4',
    },
    {
      icon: Smartphone,
      title: 'Widget màn hình chính',
      description: 'Theo dõi tiến độ ngay trên màn hình chính mà không cần mở app',
      color: '#45B7D1',
    },
    {
      icon: Bell,
      title: 'Nhắc nhở không giới hạn',
      description: 'Tạo bao nhiêu nhắc nhở tùy thích, phù hợp với lịch trình của bạn',
      color: '#96CEB4',
    },
    {
      icon: Palette,
      title: 'Theme cao cấp',
      description: 'Truy cập tất cả theme và skin đẹp mắt, cập nhật liên tục',
      color: '#FFEAA7',
    },
    {
      icon: Shield,
      title: 'Không quảng cáo',
      description: 'Trải nghiệm mượt mà, tập trung hoàn toàn vào sức khỏe của bạn',
      color: '#DDA0DD',
    },
  ];

  const plans = [
    {
      id: 'monthly',
      title: 'Gói tháng',
      price: '49.000đ',
      period: '/tháng',
      description: 'Linh hoạt, hủy bất cứ lúc nào',
    },
    {
      id: 'yearly',
      title: 'Gói năm',
      price: '399.000đ',
      period: '/năm',
      description: 'Tiết kiệm 32% - Chỉ ~33.000đ/tháng',
      popular: true,
      savings: 'Tiết kiệm 189.000đ',
    },
  ];

  if (profile.isPremium) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#E3F2FD', '#FFFFFF']}
          style={styles.gradient}
        >
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.premiumActiveHeader}>
              <LinearGradient
                colors={['#FFD700', '#FFA500']}
                style={styles.premiumBadge}
              >
                <Crown size={32} color="#FFFFFF" />
                <Text style={styles.premiumBadgeText}>Premium Active</Text>
              </LinearGradient>
              
              <Text style={styles.welcomeTitle}>Chào mừng đến với Premium! 🎉</Text>
              <Text style={styles.welcomeSubtitle}>
                Bạn đã mở khóa tất cả tính năng cao cấp
              </Text>
            </View>

            <View style={styles.activeFeatures}>
              <Text style={styles.sectionTitle}>Tính năng đã kích hoạt</Text>
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <View key={index} style={styles.activeFeatureItem}>
                    <View style={[styles.featureIconContainer, { backgroundColor: feature.color }]}>
                      <IconComponent size={20} color="#FFFFFF" />
                    </View>
                    <View style={styles.featureContent}>
                      <Text style={styles.featureTitle}>{feature.title}</Text>
                      <Text style={styles.featureDescription}>{feature.description}</Text>
                    </View>
                    <Check size={20} color="#34C759" />
                  </View>
                );
              })}
            </View>

            <View style={styles.managementSection}>
              <Text style={styles.sectionTitle}>Quản lý gói Premium</Text>
              
              <TouchableOpacity style={styles.managementItem}>
                <Text style={styles.managementTitle}>Thông tin gói</Text>
                <Text style={styles.managementSubtitle}>Premium Yearly - Kích hoạt</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.managementItem}
                onPress={() => Alert.alert('Thông báo', 'Tính năng đang phát triển')}
              >
                <Text style={styles.managementTitle}>Lịch sử thanh toán</Text>
                <Text style={styles.managementSubtitle}>Xem các giao dịch đã thực hiện</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.managementItem}
                onPress={() => Alert.alert('Thông báo', 'Tính năng đang phát triển')}
              >
                <Text style={styles.managementTitle}>Cài đặt thanh toán</Text>
                <Text style={styles.managementSubtitle}>Quản lý phương thức thanh toán</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#E3F2FD', '#FFFFFF']}
        style={styles.gradient}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <LinearGradient
            colors={['#FF6B6B', '#4ECDC4']}
            style={styles.header}
          >
            <Crown size={48} color="#FFFFFF" />
            <Text style={styles.headerTitle}>Water Tracker Premium</Text>
            <Text style={styles.headerSubtitle}>
              Nâng cấp trải nghiệm của bạn lên tầm cao mới
            </Text>
          </LinearGradient>

          <View style={styles.featuresSection}>
            <Text style={styles.sectionTitle}>Tính năng Premium</Text>
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <View key={index} style={styles.featureItem}>
                  <View style={[styles.featureIconContainer, { backgroundColor: feature.color }]}>
                    <IconComponent size={20} color="#FFFFFF" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                    <Text style={styles.featureDescription}>{feature.description}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={styles.pricingSection}>
            <Text style={styles.sectionTitle}>Chọn gói phù hợp</Text>
            {plans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  selectedPlan === plan.id && styles.selectedPlan,
                  plan.popular && styles.popularPlan,
                ]}
                onPress={() => setSelectedPlan(plan.id as any)}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularBadgeText}>Phổ biến nhất</Text>
                  </View>
                )}
                
                <View style={styles.planHeader}>
                  <Text style={styles.planTitle}>{plan.title}</Text>
                  <View style={styles.planPricing}>
                    <Text style={styles.planPrice}>{plan.price}</Text>
                    <Text style={styles.planPeriod}>{plan.period}</Text>
                  </View>
                </View>
                
                <Text style={styles.planDescription}>{plan.description}</Text>
                
                {plan.savings && (
                  <Text style={styles.planSavings}>{plan.savings}</Text>
                )}
                
                <View style={styles.planSelector}>
                  <View style={[
                    styles.radioButton,
                    selectedPlan === plan.id && styles.radioButtonSelected,
                  ]}>
                    {selectedPlan === plan.id && <View style={styles.radioButtonInner} />}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
            <LinearGradient
              colors={['#007AFF', '#0056CC']}
              style={styles.upgradeGradient}
            >
              <Crown size={20} color="#FFFFFF" />
              <Text style={styles.upgradeButtonText}>
                Nâng cấp ngay - {selectedPlan === 'monthly' ? '49.000đ/tháng' : '399.000đ/năm'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.guaranteeSection}>
            <Shield size={24} color="#34C759" />
            <Text style={styles.guaranteeText}>
              Đảm bảo hoàn tiền 100% trong 7 ngày đầu
            </Text>
          </View>

          <Text style={styles.termsText}>
            Bằng cách tiếp tục, bạn đồng ý với Điều khoản sử dụng và Chính sách bảo mật của chúng tôi
          </Text>
        </ScrollView>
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
  content: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    padding: 32,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 22,
  },
  featuresSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  featureIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  pricingSection: {
    padding: 20,
    paddingTop: 0,
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    position: 'relative',
  },
  selectedPlan: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  popularPlan: {
    borderColor: '#FF6B6B',
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: 20,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D1D1F',
  },
  planPricing: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  planPeriod: {
    fontSize: 14,
    color: '#8E8E93',
  },
  planDescription: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  planSavings: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34C759',
    marginBottom: 8,
  },
  planSelector: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#007AFF',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007AFF',
  },
  upgradeButton: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  upgradeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  upgradeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  guaranteeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  guaranteeText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
    marginLeft: 8,
  },
  termsText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    lineHeight: 16,
  },
  // Premium Active Styles
  premiumActiveHeader: {
    alignItems: 'center',
    padding: 20,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 20,
  },
  premiumBadgeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
  activeFeatures: {
    padding: 20,
  },
  activeFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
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
  managementSection: {
    padding: 20,
    paddingTop: 0,
  },
  managementItem: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  managementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  managementSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
});