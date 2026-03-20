import { Document, Page, View, Text } from '@react-pdf/renderer';
import type { SwmsDocument } from '@/types/swms';
import { styles, colors } from './styles';
import { PdfHeader } from './PdfHeader';
import { PdfStepTable } from './PdfStepTable';
import { PdfHrcwChecklist } from './PdfHrcwChecklist';
import { PdfSignatures } from './PdfSignatures';

interface SwmsPdfDocumentProps {
  swms: SwmsDocument;
}

export function SwmsPdfDocument({ swms }: SwmsPdfDocumentProps) {
  return (
    <Document
      title={swms.metadata.jobTitle}
      author={swms.metadata.companyName || 'SWMS AI'}
      subject="Safe Work Method Statement"
      keywords="SWMS, WHS, Safety, Australia"
    >
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <PdfHeader swms={swms} />

        {/* Scope of Work */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SCOPE OF WORK</Text>
          <View style={{ ...styles.sectionBody, ...styles.row }}>
            <View style={styles.col2}>
              <Text style={styles.label}>Description</Text>
              <Text style={styles.value}>{swms.scopeOfWork.description}</Text>
            </View>
            <View style={styles.col2}>
              <Text style={styles.label}>Location</Text>
              <Text style={styles.value}>{swms.scopeOfWork.location}</Text>
              <Text style={styles.label}>Duration</Text>
              <Text style={styles.value}>{swms.scopeOfWork.duration}</Text>
            </View>
          </View>
        </View>

        {/* Persons Conducting Work */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PERSONS CONDUCTING WORK</Text>
          <View style={styles.sectionBody}>
            <View style={styles.tableHeaderRow}>
              <Text style={{ ...styles.tableHeaderCell, width: '30%' }}>Role</Text>
              <Text style={{ ...styles.tableHeaderCell, width: '70%' }}>Required Qualifications / Licences</Text>
            </View>
            {swms.personsCondutingWork.map((person, idx) => (
              <View
                key={idx}
                style={{
                  ...styles.tableRow,
                  backgroundColor: idx % 2 === 0 ? colors.white : colors.lightGray,
                }}
              >
                <Text style={{ ...styles.tableCell, width: '30%', fontFamily: 'Helvetica-Bold' }}>
                  {person.role}
                </Text>
                <Text style={{ ...styles.tableCell, width: '70%' }}>
                  {person.qualifications.join(', ') || 'N/A'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Plant and Equipment */}
        {swms.plantAndEquipment.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PLANT AND EQUIPMENT</Text>
            <View style={styles.sectionBody}>
              <View style={styles.tableHeaderRow}>
                <Text style={{ ...styles.tableHeaderCell, width: '35%' }}>Item</Text>
                <Text style={{ ...styles.tableHeaderCell, width: '65%' }}>Risk Controls</Text>
              </View>
              {swms.plantAndEquipment.map((item, idx) => (
                <View
                  key={idx}
                  style={{
                    ...styles.tableRow,
                    backgroundColor: idx % 2 === 0 ? colors.white : colors.lightGray,
                  }}
                >
                  <Text style={{ ...styles.tableCell, width: '35%' }}>{item.name}</Text>
                  <Text style={{ ...styles.tableCell, width: '65%' }}>{item.riskControls}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Work Steps */}
        <PdfStepTable steps={swms.workSteps} />

        {/* HRCW Checklist */}
        <PdfHrcwChecklist categories={swms.hrcwChecklist} />

        {/* Signatures */}
        <PdfSignatures signatures={swms.signatures} />

        {/* Disclaimer footer */}
        <Text style={styles.disclaimer}>
          This SWMS was generated using AI assistance. A competent person must review and approve this document before use on site.
          {' '}This document does not substitute for professional WHS advice.
        </Text>

        {/* Page number */}
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
          fixed
        />
      </Page>
    </Document>
  );
}
