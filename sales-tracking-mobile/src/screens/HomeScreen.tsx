import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, Dimensions } from 'react-native';
import RevenueCard from '../components/RevenueCard';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { LineChart } from 'react-native-chart-kit';

const HomeScreen = () => {
  const { sales, products, enquiries } = useAppContext();
  const screenWidth = Dimensions.get('window').width;
  
  const [chartMode, setChartMode] = useState<'revenue' | 'sales'>('revenue');

  const totalSalesRevenue = sales.reduce((sum, sale) => sum + parseFloat(sale.totalAmount || '0'), 0);
  const salesCount = sales.length;
  const productsCount = products.length;
  const enquiriesCount = enquiries.length;

  const baseRevenueData = [0, 0, 0, 0, 0, 0, totalSalesRevenue];
  const baseSalesData = [0, 0, 0, 0, 0, 0, salesCount];

  const currentChartData = chartMode === 'revenue' ? baseRevenueData : baseSalesData;
  const chartValues = currentChartData.every(v => v === 0) ? [0,0,0,0,0,0,0.1] : currentChartData;

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'],
    datasets: [
      {
        data: chartValues,
        color: (opacity = 1) => chartMode === 'revenue' ? `rgba(255, 179, 0, ${opacity})` : `rgba(0, 230, 118, ${opacity})`,
        strokeWidth: 2
      }
    ],
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi Sahgal! <Text>👋</Text></Text>
            <Text style={styles.subGreeting}>Let's Track your Sales</Text>
          </View>
          <TouchableOpacity style={styles.notificationIcon}>
             <Ionicons name="notifications-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.cardsRow}>
          <RevenueCard 
            title={`GH₵ ${totalSalesRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}`} 
            subtitle="Today's Sales" 
            color="#FFB300" 
            icon="wallet" 
          />
          <RevenueCard 
            title={salesCount.toString()} 
            subtitle="Sales Count" 
            color="#00E676" 
            icon="bar-chart" 
          />
        </View>

        <View style={styles.cardsRow}>
          <RevenueCard 
            title={productsCount.toString()} 
            subtitle="Products" 
            color="#00B0FF" 
            icon="cube" 
          />
          <RevenueCard 
            title={enquiriesCount.toString()} 
            subtitle="Enquiries" 
            color="#FF7043" 
            icon="help-circle" 
          />
        </View>

        <TouchableOpacity style={styles.calendarButton}>
          <Text style={styles.calendarButtonText}>Calendar</Text>
        </TouchableOpacity>

        <View style={styles.chartSection}>
           <View style={styles.chartHeaderRow}>
             <TouchableOpacity onPress={() => setChartMode('revenue')}>
               <Text style={[styles.chartLabel, chartMode === 'revenue' && styles.chartLabelActive]}>Revenue this week</Text>
               <Text style={styles.chartValue}>GH₵ {totalSalesRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</Text>
             </TouchableOpacity>
             <TouchableOpacity onPress={() => setChartMode('sales')}>
               <Text style={[styles.chartLabel, chartMode === 'sales' && styles.chartLabelActive]}>Sales Count this week</Text>
               <Text style={styles.chartValue}>{salesCount}</Text>
             </TouchableOpacity>
           </View>
           
           <View style={styles.chartContainer}>
             <LineChart
               data={chartData}
               width={screenWidth - 40}
               height={220}
               chartConfig={{
                 backgroundColor: '#ffffff',
                 backgroundGradientFrom: '#ffffff',
                 backgroundGradientTo: '#ffffff',
                 decimalPlaces: chartMode === 'revenue' ? 2 : 0,
                 color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                 labelColor: (opacity = 1) => `rgba(150, 150, 150, ${opacity})`,
                 style: {
                   borderRadius: 16
                 },
                 propsForDots: {
                   r: "4",
                   strokeWidth: "2",
                   stroke: chartMode === 'revenue' ? "#FFB300" : "#00E676"
                 }
               }}
               bezier
               style={{
                 marginVertical: 8,
                 borderRadius: 16
               }}
             />
           </View>
        </View>

        <View style={styles.recentSalesSection}>
          <Text style={styles.sectionTitle}>Recent Sales</Text>
          {sales.length === 0 ? (
            <Text style={styles.noSalesText}>No sales recorded yet.</Text>
          ) : (
            sales.map((sale) => (
              <View key={sale.id} style={styles.saleCard}>
                <View style={styles.saleIconContainer}>
                  <Ionicons name="cart-outline" size={24} color="#00E676" />
                </View>
                <View style={styles.saleInfo}>
                  <Text style={styles.saleCustomer}>{sale.customerName}</Text>
                  <Text style={styles.saleProduct}>{sale.quantity}x {sale.productName}</Text>
                  <Text style={styles.saleDate}>{sale.date}</Text>
                </View>
                <Text style={styles.saleAmount}>+GH₵ {sale.totalAmount}</Text>
              </View>
            ))
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  subGreeting: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  notificationIcon: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginHorizontal: -5,
  },
  calendarButton: {
    backgroundColor: '#00B0FF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },
  calendarButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  chartSection: {
    marginTop: 10,
  },
  chartHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  chartLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  chartLabelActive: {
    color: '#00B0FF',
    fontWeight: 'bold',
  },
  chartValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  chartSubValue: {
    fontSize: 12,
    color: '#888',
    fontWeight: 'normal',
  },
  chartContainer: {
    alignItems: 'center',
  },
  recentSalesSection: {
    marginTop: 30,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  noSalesText: {
    color: '#888',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  saleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  saleIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6FFEA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  saleInfo: {
    flex: 1,
  },
  saleCustomer: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  saleProduct: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  saleDate: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  saleAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00E676',
  }
});

export default HomeScreen;