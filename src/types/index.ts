export interface MemberFormData {
  fullName: string;
  jamaat: string;
  circuit: string;
  phoneNumber: string;
  courseOfStudy: string;
  expectedGraduation: string;
  schoolSeekingAdmission: string;
  proposedCourse: string;
}

export interface FormSubmission extends MemberFormData {
  unit: string;
  timestamp: string;
}

export type UnitType = 
  | 'MOOR'
  | 'LAUTECH/ISEYIN CAMPUS'
  | 'LEADCITY'
  | 'UI'
  | 'FSS'
  | 'OYSCATECH'
  | 'SPED'
  | 'TPI'
  | 'ECOAED'
  | 'NOT APPLICABLE';

export const UNITS: UnitType[] = [
  'MOOR',
  'LAUTECH/ISEYIN CAMPUS',
  'LEADCITY',
  'UI',
  'FSS',
  'OYSCATECH',
  'SPED',
  'TPI',
  'ECOAED',
  'NOT APPLICABLE',
];

export const isJambite = (unit: UnitType): boolean => unit === 'NOT APPLICABLE';
