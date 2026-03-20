import type { SwmsDocument } from '@/types/swms';

export const validSwmsDocument: SwmsDocument = {
  metadata: {
    jobTitle: 'Electrical Rewiring — 3-Bedroom House',
    companyName: 'Test Electrical Pty Ltd',
    abn: '12345678901',
    date: '20/03/2026',
    state: 'NSW',
    whsLegislation: 'WHS Act 2011 (NSW) & WHS Regulation 2017 (NSW)',
  },
  scopeOfWork: {
    description: 'Complete rewiring of a 3-bedroom residential house including switchboard upgrade.',
    location: '42 Smith Street, Parramatta NSW 2150',
    duration: '3 days',
  },
  personsCondutingWork: [
    {
      role: 'Licensed Electrician',
      qualifications: ['NSW Electrical Contractor Licence', 'AS/NZS 3000 Wiring Rules'],
    },
  ],
  plantAndEquipment: [
    { name: 'Cable drum', riskControls: 'Stored upright, cable dispensed slowly' },
    { name: 'Power drill', riskControls: 'Pre-use inspection, RCD protected' },
  ],
  workSteps: [
    {
      stepNumber: 1,
      name: 'Isolate and de-energise supply',
      description: 'Turn off and lock out the main switchboard before starting work.',
      hazards: [
        {
          description: 'Contact with live electrical conductors',
          riskRating: 'Extreme',
          controlMeasures: [
            { measure: 'Switch off mains and apply lockout/tagout', controlType: 'Elimination' },
            { measure: 'Test with approved voltage tester before touching any conductor', controlType: 'Engineering' },
          ],
        },
      ],
    },
    {
      stepNumber: 2,
      name: 'Remove old wiring',
      description: 'Pull out the old cables from ceiling cavities and wall cavities.',
      hazards: [
        {
          description: 'Asbestos insulation in ceiling cavity',
          riskRating: 'High',
          controlMeasures: [
            { measure: 'Conduct asbestos assessment before work begins', controlType: 'Elimination' },
            { measure: 'Wear P2 respirator if asbestos suspected', controlType: 'PPE' },
          ],
        },
      ],
    },
    {
      stepNumber: 3,
      name: 'Install new switchboard',
      description: 'Mount new switchboard enclosure and install circuit breakers and RCDs.',
      hazards: [
        {
          description: 'Manual handling — heavy switchboard enclosure',
          riskRating: 'Medium',
          controlMeasures: [
            { measure: 'Two-person lift for enclosures over 10kg', controlType: 'Administrative' },
          ],
        },
      ],
    },
    {
      stepNumber: 4,
      name: 'Run new cables',
      description: 'Install new TPS cabling through ceiling and wall cavities.',
      hazards: [
        {
          description: 'Working at height on ladder',
          riskRating: 'High',
          controlMeasures: [
            { measure: 'Use platform ladder rated to AS/NZS 1892', controlType: 'Engineering' },
            { measure: 'Never overreach from ladder', controlType: 'Administrative' },
          ],
        },
      ],
    },
    {
      stepNumber: 5,
      name: 'Test and commission',
      description: 'Test all circuits with an approved tester before re-energising the switchboard.',
      hazards: [
        {
          description: 'Re-energising live circuits',
          riskRating: 'High',
          controlMeasures: [
            { measure: 'Conduct insulation resistance test before energising', controlType: 'Engineering' },
            { measure: 'Ensure all workers are clear before re-energising', controlType: 'Administrative' },
          ],
        },
      ],
    },
  ],
  hrcwChecklist: [
    { id: 1, name: 'Work at Heights', applicable: true, details: 'Ladder work in ceiling cavity above 2m' },
    { id: 2, name: 'Telecommunications Tower Work', applicable: false },
    { id: 3, name: 'Demolition of Load-bearing Structure', applicable: false },
    { id: 4, name: 'Disturbance of Asbestos', applicable: true, details: 'Possible asbestos insulation in ceiling cavity' },
    { id: 5, name: 'Structural Alterations Requiring Temporary Support', applicable: false },
    { id: 6, name: 'Work in Confined Space', applicable: false },
    { id: 7, name: 'Work in Shaft or Trench Deeper than 1.5m', applicable: false },
    { id: 8, name: 'Work Using Explosives', applicable: false },
    { id: 9, name: 'Work Near Pressurised Gas Distribution Main', applicable: false },
    { id: 10, name: 'Work Near Energised Electrical Installation', applicable: true, details: 'Working near energised switchboard' },
    { id: 11, name: 'Work in an Area with Contaminated or Flammable Atmosphere', applicable: false },
    { id: 12, name: 'Tilt-up or Precast Concrete', applicable: false },
    { id: 13, name: 'Work Near Traffic', applicable: false },
    { id: 14, name: 'Work Near Energised Train Lines', applicable: false },
    { id: 15, name: 'Diving Work', applicable: false },
    { id: 16, name: 'Work on or Near Artificial Lighting Installation', applicable: false },
    { id: 17, name: 'Work Involving a Structural Steel Element', applicable: false },
    { id: 18, name: 'Work Using Powered Mobile Plant', applicable: false },
  ],
  signatures: [
    { role: 'Worker', name: '', date: '' },
    { role: 'Supervisor', name: '', date: '' },
    { role: 'Site Manager', name: '', date: '' },
  ],
};
