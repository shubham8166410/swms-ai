import type { AustralianState } from '@/types/swms';

export interface StateInfo {
  name: string;
  whsAct: string;
  whsRegulation: string;
  shortLegislation: string;
}

export const STATE_INFO: Record<AustralianState, StateInfo> = {
  NSW: {
    name: 'New South Wales',
    whsAct: 'Work Health and Safety Act 2011 (NSW)',
    whsRegulation: 'Work Health and Safety Regulation 2017 (NSW)',
    shortLegislation: 'WHS Act 2011 (NSW) & WHS Regulation 2017 (NSW)',
  },
  VIC: {
    name: 'Victoria',
    whsAct: 'Occupational Health and Safety Act 2004 (VIC)',
    whsRegulation: 'Occupational Health and Safety Regulations 2017 (VIC)',
    shortLegislation: 'OHS Act 2004 (VIC) & OHS Regulations 2017 (VIC)',
  },
  QLD: {
    name: 'Queensland',
    whsAct: 'Work Health and Safety Act 2011 (QLD)',
    whsRegulation: 'Work Health and Safety Regulation 2011 (QLD)',
    shortLegislation: 'WHS Act 2011 (QLD) & WHS Regulation 2011 (QLD)',
  },
  WA: {
    name: 'Western Australia',
    whsAct: 'Work Health and Safety Act 2020 (WA)',
    whsRegulation: 'Work Health and Safety (General) Regulations 2022 (WA)',
    shortLegislation: 'WHS Act 2020 (WA) & WHS Regulations 2022 (WA)',
  },
  SA: {
    name: 'South Australia',
    whsAct: 'Work Health and Safety Act 2012 (SA)',
    whsRegulation: 'Work Health and Safety Regulations 2012 (SA)',
    shortLegislation: 'WHS Act 2012 (SA) & WHS Regulations 2012 (SA)',
  },
};

export const AUSTRALIAN_STATES: AustralianState[] = ['NSW', 'VIC', 'QLD', 'WA', 'SA'];
