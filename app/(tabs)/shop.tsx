import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ShoppingBag, Palette, Volume2, Check, Crown, Star, X } from 'lucide-react-native';
import { useWaterStore } from '@/stores/water-store';

export default function ShopScreen() {
  const { shopItems, purchaseItem, profile } = useWaterStore();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'skin' | 'theme' | 'sound'>('all');
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const categories = [
    { id: 'all', name: 'Tất cả', icon: ShoppingBag },
    { id: 'skin', name: 'Ly nước', icon: ShoppingBag },
    { id: 'theme', name: 'Giao diện', icon: Palette },
    { id: 'sound', name: 'Âm thanh', icon: Volume2 },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? shopItems 
    : shopItems.filter(item => item.category === selectedCategory);

  const handlePurchase = (item: any) => {
    if (item.purchased) return;
    
    Alert.alert(
      'Xác nhận mua hàng',
      `Bạn có muốn mua "${item.name}" với giá ${item.price}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Mua ngay',
          onPress: () => {
            purchaseItem(item.id);
            Alert.alert('Thành công!', `Đã mua "${item.name}" thành công!\n\nItem sẽ được áp dụng tự động vào ứng dụng.`);
          },
        },
      ]
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'skin': return '🥤';
      case 'theme': return '🎨';
      case 'sound': return '🔊';
      default: return '🛍️';
    }
  };

  const PremiumBanner = () => (
    <TouchableOpacity
      style={styles.premiumBanner}
      onPress={() => setShowPremiumModal(true)}
    >
      <LinearGradient
        colors={['#FF6B6B', '#4ECDC4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.premiumGradient}
      >
        <Crown size={32} color="#FFFFFF" />
        <View style={styles.premiumContent}>
          <Text style={styles.premiumTitle}>Nâng cấp Premium</Text>
          <Text style={styles.premiumSubtitle}>Khỏe mạnh hơn mỗi ngày</Text>
        </View>
        <Text style={styles.premiumCta}>Nâng cấp →</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const PremiumModal = () => (
    <Modal
      visible={showPremiumModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowPremiumModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.premiumModalContent}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowPremiumModal(false)}
          >
            <X size={24} color="#8E8E93" />
          </TouchableOpacity>
          
          <LinearGradient
            colors={['#FF6B6B', '#4ECDC4']}
            style={styles.premiumHeader}
          >
            <Crown size={48} color="#FFFFFF" />
            <Text style={styles.premiumModalTitle}>Water Tracker Premium</Text>
            <Text style={styles.premiumModalSubtitle}>Nâng cấp trải nghiệm của bạn</Text>
          </LinearGradient>

          <ScrollView style={styles.featuresContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.feature}>
              <Star size={24} color="#FF6B6B" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Nhắc nhở thông minh</Text>
                <Text style={styles.featureDescription}>
                  Tự động điều chỉnh theo thói quen & thời tiết
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Star size={24} color="#FF6B6B" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Biểu đồ chi tiết</Text>
                <Text style={styles.featureDescription}>
                  Theo dõi tiến độ theo tuần, tháng với biểu đồ đẹp mắt
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Star size={24} color="#FF6B6B" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Widget màn hình chính</Text>
                <Text style={styles.featureDescription}>
                  Theo dõi tiến độ ngay trên màn hình chính
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Star size={24} color="#FF6B6B" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Không quảng cáo</Text>
                <Text style={styles.featureDescription}>
                  Trải nghiệm mượt mà không bị gián đoạn
                </Text>
              </View>
            </View>

            <View style={styles.feature}>
              <Star size={24} color="#FF6B6B" />
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Nhắc nhở không giới hạn</Text>
                <Text style={styles.featureDescription}>
                  Tạo bao nhiêu nhắc nhở tùy thích
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.pricingContainer}>
            <TouchableOpacity style={styles.pricingOption}>
              <Text style={styles.pricingTitle}>Gói tháng</Text>
              <Text style={styles.pricingPrice}>49.000đ/tháng</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.pricingOption, styles.popularOption]}>
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>Phổ biến</Text>
              </View>
              <Text style={styles.pricingTitle}>Gói năm</Text>
              <Text style={styles.pricingPrice}>399.000đ/năm</Text>
              <Text style={styles.pricingSave}>Tiết kiệm 32%</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.upgradeButton}>
            <Text style={styles.upgradeButtonText}>Nâng cấp ngay</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            Bằng cách tiếp tục, bạn đồng ý với Điều khoản sử dụng và Chính sách bảo mật
          </Text>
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
          <Text style={styles.title}>Cửa hàng</Text>
          <Text style={styles.subtitle}>
            Tùy chỉnh ứng dụng theo phong cách của bạn
          </Text>
        </View>

        <PremiumBanner />
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categorySelector}
          contentContainerStyle={styles.categorySelectorContent}
        >
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.id && styles.selectedCategoryButton
                ]}
                onPress={() => setSelectedCategory(category.id as any)}
              >
                <IconComponent
                  size={20}
                  color={selectedCategory === category.id ? '#FFFFFF' : '#007AFF'}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === category.id && styles.selectedCategoryButtonText
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.itemsGrid}>
            {filteredItems.map((item) => (
              <View key={item.id} style={styles.itemCard}>
                <View style={styles.itemImageContainer}>
                  <Image source={{ uri: item.image }} style={styles.itemImage} />
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>
                      {getCategoryIcon(item.category)}
                    </Text>
                  </View>
                  {item.purchased && (
                    <View style={styles.purchasedBadge}>
                      <Check size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
                
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                </View>
                
                <TouchableOpacity
                  style={[
                    styles.purchaseButton,
                    item.purchased && styles.purchasedButton
                  ]}
                  onPress={() => handlePurchase(item)}
                  disabled={item.purchased}
                >
                  <Text
                    style={[
                      styles.purchaseButtonText,
                      item.purchased && styles.purchasedButtonText
                    ]}
                  >
                    {item.purchased ? 'Đã mua' : 'Mua ngay'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              💡 Mẹo: Các item đã mua sẽ được áp dụng tự động vào ứng dụng
            </Text>
          </View>
        </ScrollView>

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
  categorySelector: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categorySelectorContent: {
    paddingRight: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  selectedCategoryButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
    marginLeft: 6,
  },
  selectedCategoryButtonText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  itemCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  itemImageContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  itemImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    backgroundColor: '#F2F2F7',
  },
  categoryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryBadgeText: {
    fontSize: 12,
  },
  purchasedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#34C759',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    marginBottom: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
  },
  purchaseButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
  },
  purchasedButton: {
    backgroundColor: '#34C759',
  },
  purchaseButtonText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  purchasedButtonText: {
    color: '#FFFFFF',
  },
  footer: {
    backgroundColor: '#F2F2F7',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  premiumBanner: {
    marginBottom: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },
  premiumGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  premiumContent: {
    flex: 1,
    marginLeft: 16,
  },
  premiumTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  premiumSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  premiumCta: {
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
  premiumModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    margin: 20,
    maxHeight: '90%',
    width: '90%',
    maxWidth: 400,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumHeader: {
    alignItems: 'center',
    padding: 32,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  premiumModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
  },
  premiumModalSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 8,
  },
  featuresContainer: {
    padding: 24,
    maxHeight: 240,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  featureContent: {
    flex: 1,
    marginLeft: 16,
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
  pricingContainer: {
    flexDirection: 'row',
    padding: 24,
    paddingTop: 0,
  },
  pricingOption: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    position: 'relative',
  },
  popularOption: {
    backgroundColor: '#E3F2FD',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pricingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 8,
  },
  pricingPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  pricingSave: {
    fontSize: 12,
    color: '#34C759',
    fontWeight: '600',
    marginTop: 4,
  },
  upgradeButton: {
    backgroundColor: '#007AFF',
    margin: 24,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  upgradeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  termsText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
    marginHorizontal: 24,
    marginBottom: 24,
    lineHeight: 16,
  },
});