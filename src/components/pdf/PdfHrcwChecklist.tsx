import { View, Text } from '@react-pdf/renderer';
import type { HrcwCategory } from '@/types/swms';
import { styles, colors } from './styles';

interface PdfHrcwChecklistProps {
  categories: HrcwCategory[];
}

export function PdfHrcwChecklist({ categories }: PdfHrcwChecklistProps) {
  const half = Math.ceil(categories.length / 2);
  const leftCol = categories.slice(0, half);
  const rightCol = categories.slice(half);

  const renderItem = (cat: HrcwCategory) => (
    <View
      key={cat.id}
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 4,
        paddingBottom: 4,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}
    >
      <View
        style={{
          width: 14,
          height: 14,
          borderWidth: 1,
          borderColor: cat.applicable ? colors.orange : colors.border,
          backgroundColor: cat.applicable ? colors.orange : colors.white,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 6,
          marginTop: 1,
          flexShrink: 0,
        }}
      >
        {cat.applicable && (
          <Text style={{ fontSize: 8, color: colors.white, fontFamily: 'Helvetica-Bold' }}>✓</Text>
        )}
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 8,
            fontFamily: cat.applicable ? 'Helvetica-Bold' : 'Helvetica',
            color: cat.applicable ? colors.black : colors.gray,
          }}
        >
          {cat.id}. {cat.name}
        </Text>
        {cat.applicable && cat.details && (
          <Text style={{ fontSize: 7, color: colors.orange, marginTop: 1 }}>{cat.details}</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>HIGH RISK CONSTRUCTION WORK (HRCW) CHECKLIST</Text>
      <View style={{ ...styles.sectionBody, flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>{leftCol.map(renderItem)}</View>
        <View style={{ flex: 1 }}>{rightCol.map(renderItem)}</View>
      </View>
    </View>
  );
}
