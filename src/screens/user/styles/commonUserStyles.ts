import { StyleSheet, Platform, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const CARD = (width - 64) / 3;

export const styles = StyleSheet.create({
  /* ───────── common styles ───────── */
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  ordersHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#D4EDF8',
    borderRadius: 10,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterText: {
    fontWeight: '600',
    color: '#555',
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
    backgroundColor: '#D4EDF8',
    padding: 7,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignSelf: 'flex-end',
  },
  acceptText: {
    fontWeight: '700',
    color: '#000',
    fontSize: 13,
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

  /* ───────── home screen specific ───────── */
  headerWrapper: {
    backgroundColor: '#D4EDF8',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 40 : 25,
    paddingBottom: 70,
  },
  commonHeaderWrapper: {
    backgroundColor: '#D4EDF8',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 40 : 25,
    paddingBottom: 20,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  bellWrap: {
    padding: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 22,
    backgroundColor: '#fff',
  },
  /* location centered in header row */
  locationCenter: {
    flex: 1,
    alignItems: 'center',
  },
  locationLabel: {
    fontSize: 12,
    color: '#555',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginTop: 2,
  },
  pill: {
    position: 'absolute',
    bottom: -24,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    backgroundColor: '#00BEE7',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#fff',
    marginHorizontal: 10,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    marginBottom: 10,
  },
  chefCard: {
    width: CARD,
    marginRight: 16,
    alignItems: 'center',
  },
  chefImage: {
    width: CARD - 6,
    height: CARD - 6,
    borderRadius: 12,
    backgroundColor: '#E6F6FD',
  },
  chefName: {
    marginTop: 6,
    textAlign: 'center',
    color: '#444',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F7FA',
    borderRadius: 25,
    padding: 4,
    marginTop: 6,
  },
  tab: {
    flex: 1,
    paddingVertical: 5,
    paddingTop:10,
    borderRadius: 20,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  dishSection: {
    paddingHorizontal: 20,
    marginTop: 14,
  },
  dishCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    overflow: 'hidden',
  },
  dishImage: {
    width: 100,
    height: 110,
  },
  dishContent: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  dishDesc: {
    color: '#555',
    marginVertical: 4,
  },
  priceText: {
    marginTop: 6,
    color: '#111',
  },
});
