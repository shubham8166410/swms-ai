import { StyleSheet } from '@react-pdf/renderer';

export const colors = {
  orange: '#f97316',
  black: '#111827',
  darkGray: '#374151',
  gray: '#6b7280',
  lightGray: '#f9fafb',
  border: '#e5e7eb',
  white: '#ffffff',
  riskLow: '#dcfce7',
  riskLowText: '#166534',
  riskMedium: '#fef9c3',
  riskMediumText: '#854d0e',
  riskHigh: '#ffedd5',
  riskHighText: '#9a3412',
  riskExtreme: '#fee2e2',
  riskExtremeText: '#991b1b',
};

export const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: colors.darkGray,
    paddingTop: 40,
    paddingBottom: 50,
    paddingHorizontal: 40,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: colors.orange,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  docTitle: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: colors.orange,
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: colors.black,
    marginBottom: 2,
  },
  headerMeta: {
    fontSize: 8,
    color: colors.gray,
    marginBottom: 2,
  },
  logoBadge: {
    width: 60,
    height: 60,
    backgroundColor: colors.lightGray,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  logoText: {
    fontSize: 7,
    color: colors.gray,
    textAlign: 'center',
  },
  // Section
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: colors.white,
    backgroundColor: colors.orange,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginBottom: 0,
  },
  sectionBody: {
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 0,
    padding: 8,
  },
  // Table
  table: {
    width: '100%',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: colors.lightGray,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tableCell: {
    padding: 5,
    fontSize: 8,
  },
  tableHeaderCell: {
    padding: 5,
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: colors.darkGray,
  },
  // Flex helpers
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  col2: {
    flex: 1,
  },
  // Text
  body: {
    fontSize: 9,
    color: colors.darkGray,
    lineHeight: 1.4,
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
  },
  small: {
    fontSize: 8,
    color: colors.gray,
  },
  label: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: colors.gray,
    marginBottom: 2,
  },
  value: {
    fontSize: 9,
    color: colors.black,
    marginBottom: 6,
  },
  // Footer
  pageNumber: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 8,
    color: colors.gray,
  },
  disclaimer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 7,
    color: colors.gray,
    textAlign: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 6,
  },
});
