import { StyleSheet } from "react-native";
import { GlobalColors } from "../../styles/Colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  ordersHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  filterButton: {
    paddingVertical: 8,  
    paddingHorizontal: 14,
    backgroundColor: '#D4EDF8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,       
    minWidth: 110,    
  },
  
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 1,    
  },
  filterText: {
    fontWeight: '600',
    color: '#555',
    lineHeight: 20,
  },
  activeFilter: {
    backgroundColor: '#000',
  },
  activeFilterText: {
    color: '#fff',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  expandedSection: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  orderNo: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 8,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodImage: {
    width: 80,
    height: 80,
    borderRadius: 4,
  },
  orderDetails: {
    flex: 1,
    marginHorizontal: 6,
  },
  title: {
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 4,
  },
  sub: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  bold: {
    fontWeight: '600',
  },
  acceptBtn: {
    backgroundColor: GlobalColors.colors.primaryColor,
    padding: 7,
    paddingHorizontal: 15,
    borderRadius: 20,
    // alignSelf: 'flex-end',
    marginBottom: 10,
  },
  acceptText: {
    color: GlobalColors.colors.white,
  },
  declineBtn: {
    backgroundColor: '#f25258',
    padding: 7,
    paddingHorizontal: 15,
    borderRadius: 20,
    // alignSelf: 'flex-end',
  },
  declineText: {
    color: GlobalColors.colors.white,
  },
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },
  categoryButton: {
    alignItems: 'center',
    padding: 10,
    flex: 1,
  },
  activeCategory: {
    backgroundColor: '#E0F7FA',
    borderRadius: 10,
  },
  categoryLabel: {
    marginTop: 4,
    fontSize: 12,
    color: '#333',
  },
  listContent: {
    paddingBottom: 100,
  },
  iconActions: {
    flexDirection: 'row',
    gap: 10,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: '#00B2D9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollTabs: {
    marginBottom: 25,          // 👈 gives clear space before the FlatList
    backgroundColor: '#F7F8FA', // 👈 keeps background consistent
    paddingTop: 4,              // 👈 lifts it slightly off the heading
    borderBottomWidth: 0.5,     // 👈 optional subtle divider
    borderBottomColor: '#ddd',
  },
});
