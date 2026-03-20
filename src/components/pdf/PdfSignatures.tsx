import { View, Text } from '@react-pdf/renderer';
import type { SignatureRow } from '@/types/swms';
import { styles, colors } from './styles';

interface PdfSignaturesProps {
  signatures: SignatureRow[];
}

export function PdfSignatures({ signatures }: PdfSignaturesProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>SIGN-OFF AND ACKNOWLEDGEMENT</Text>
      <View style={styles.sectionBody}>
        <Text style={{ ...styles.small, marginBottom: 8 }}>
          By signing below, I confirm that I have read and understood this SWMS, I am competent to
          carry out the work described, and I will work in accordance with the controls specified.
        </Text>

        {/* Header row */}
        <View style={{ ...styles.tableHeaderRow, marginBottom: 0 }}>
          <Text style={{ ...styles.tableHeaderCell, width: '20%' }}>Role</Text>
          <Text style={{ ...styles.tableHeaderCell, width: '30%' }}>Print Name</Text>
          <Text style={{ ...styles.tableHeaderCell, width: '30%' }}>Signature</Text>
          <Text style={{ ...styles.tableHeaderCell, width: '20%' }}>Date</Text>
        </View>

        {signatures.map((sig, idx) => (
          <View
            key={idx}
            style={{
              ...styles.tableRow,
              minHeight: 28,
              backgroundColor: idx % 2 === 0 ? colors.white : colors.lightGray,
            }}
          >
            <Text style={{ ...styles.tableCell, width: '20%', fontFamily: 'Helvetica-Bold' }}>
              {sig.role}
            </Text>
            <Text style={{ ...styles.tableCell, width: '30%', color: colors.lightGray }}>
              {sig.name || '________________________________'}
            </Text>
            <Text style={{ ...styles.tableCell, width: '30%', color: colors.lightGray }}>
              ________________________________
            </Text>
            <Text style={{ ...styles.tableCell, width: '20%', color: colors.lightGray }}>
              {sig.date || '__/__/____'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
