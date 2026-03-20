import { View, Text } from '@react-pdf/renderer';
import type { WorkStep, RiskRating } from '@/types/swms';
import { styles, colors } from './styles';

const RISK_COLORS: Record<RiskRating, { bg: string; text: string }> = {
  Low: { bg: colors.riskLow, text: colors.riskLowText },
  Medium: { bg: colors.riskMedium, text: colors.riskMediumText },
  High: { bg: colors.riskHigh, text: colors.riskHighText },
  Extreme: { bg: colors.riskExtreme, text: colors.riskExtremeText },
};

interface PdfStepTableProps {
  steps: WorkStep[];
}

export function PdfStepTable({ steps }: PdfStepTableProps) {
  const colWidths = {
    step: '5%',
    activity: '20%',
    hazard: '22%',
    risk: '8%',
    control: '30%',
    type: '15%',
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>WORK STEPS, HAZARDS AND CONTROL MEASURES</Text>
      <View style={styles.sectionBody}>
        {/* Table header */}
        <View style={styles.tableHeaderRow}>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.step }}>#</Text>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.activity }}>Activity</Text>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.hazard }}>Hazard</Text>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.risk }}>Risk</Text>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.control }}>Control Measures</Text>
          <Text style={{ ...styles.tableHeaderCell, width: colWidths.type }}>Control Type</Text>
        </View>

        {steps.map((step) =>
          step.hazards.map((hazard, hIdx) =>
            hazard.controlMeasures.map((control, cIdx) => {
              const riskColor = RISK_COLORS[hazard.riskRating] ?? RISK_COLORS.Medium;
              const isFirstHazardRow = cIdx === 0;
              const isFirstStepRow = hIdx === 0 && cIdx === 0;

              return (
                <View
                  key={`${step.stepNumber}-${hIdx}-${cIdx}`}
                  style={{
                    ...styles.tableRow,
                    backgroundColor: step.stepNumber % 2 === 0 ? colors.lightGray : colors.white,
                  }}
                >
                  <Text style={{ ...styles.tableCell, width: colWidths.step }}>
                    {isFirstStepRow ? String(step.stepNumber) : ''}
                  </Text>
                  <Text style={{ ...styles.tableCell, width: colWidths.activity }}>
                    {isFirstStepRow ? step.name : ''}
                  </Text>
                  <Text style={{ ...styles.tableCell, width: colWidths.hazard }}>
                    {isFirstHazardRow ? hazard.description : ''}
                  </Text>
                  <View style={{ width: colWidths.risk, padding: 3, justifyContent: 'center' }}>
                    {isFirstHazardRow ? (
                      <View
                        style={{
                          backgroundColor: riskColor.bg,
                          paddingVertical: 2,
                          paddingHorizontal: 3,
                          borderRadius: 2,
                        }}
                      >
                        <Text style={{ fontSize: 7, color: riskColor.text, textAlign: 'center' }}>
                          {hazard.riskRating}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={{ ...styles.tableCell, width: colWidths.control }}>
                    {control.measure}
                  </Text>
                  <Text style={{ ...styles.tableCell, width: colWidths.type }}>
                    {control.controlType}
                  </Text>
                </View>
              );
            })
          )
        )}
      </View>
    </View>
  );
}
