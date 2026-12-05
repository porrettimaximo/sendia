/**
 * Catálogo inicial de signos vitales estandarizados con LOINC (código) y UCUM (unidad).
 */
export const VITAL_PARAMETERS = {
  HEART_RATE: { code: '8867-4', name: 'heart-rate', unit: '/min' },
  SPO2: { code: '2708-6', name: 'spo2', unit: '%' },
  RESPIRATORY_RATE: { code: '9279-1', name: 'respiratory-rate', unit: '/min' },
  BODY_TEMPERATURE: { code: '8310-5', name: 'body-temperature', unit: 'Cel' },
  SYSTOLIC_BP: { code: '8480-6', name: 'systolic-bp', unit: 'mm[Hg]' },
  DIASTOLIC_BP: { code: '8462-4', name: 'diastolic-bp', unit: 'mm[Hg]' },
} as const;

export type QualityStatus = 'valid' | 'suspect' | 'invalid';
export type MeasurementOrigin = 'medical-device' | 'manual-entry' | 'simulator';
export type SourceProtocol = 'HL7' | 'BLE' | 'WIFI' | 'MANUAL' | 'SIMULATOR';

export interface ClinicalMeasurementEvent {
  eventId: string;
  eventType: 'clinical.measurement';
  schemaVersion: '1.0';
  sequenceNumber: number;
  tenantId: string;
  patientId: string;
  encounterId: string;
  deviceId: string;
  parameter: {
    code: string;
    name: string;
    value: number;
    unit: string;
  };
  measurementTime: string;
  receivedTime: string;
  quality: {
    status: QualityStatus;
    source: MeasurementOrigin;
  };
  source: {
    protocol: SourceProtocol;
    adapter: string;
  };
}
