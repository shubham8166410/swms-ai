import { View, Text } from '@react-pdf/renderer';
import type { SwmsDocument } from '@/types/swms';
import { styles, colors } from './styles';

interface PdfHeaderProps {
  swms: SwmsDocument;
}

export function PdfHeader({ swms }: PdfHeaderProps) {
  const { metadata } = swms;

  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.docTitle}>SAFE WORK METHOD STATEMENT</Text>
        <Text style={styles.jobTitle}>{metadata.jobTitle}</Text>
        <Text style={styles.headerMeta}>Company: {metadata.companyName || 'N/A'}</Text>
        {metadata.abn && <Text style={styles.headerMeta}>ABN: {metadata.abn}</Text>}
        <Text style={styles.headerMeta}>Date: {metadata.date}</Text>
        <Text style={styles.headerMeta}>State: {metadata.state}</Text>
        <Text style={{ ...styles.headerMeta, color: colors.orange }}>
          {metadata.whsLegislation}
        </Text>
      </View>

      <View style={styles.headerRight}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>COMPANY{'\n'}LOGO</Text>
        </View>
        <View style={{ ...styles.logoBadge, backgroundColor: '#fff7ed', borderColor: colors.orange }}>
          <Text style={{ ...styles.logoText, color: colors.orange, fontFamily: 'Helvetica-Bold' }}>
            WHS{'\n'}COMPLIANT
          </Text>
        </View>
      </View>
    </View>
  );
}
