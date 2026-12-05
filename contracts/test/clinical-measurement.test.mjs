import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.resolve(__dirname, '../schemas/clinical-measurement.schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

function validateEvent(evt) {
  for (const field of schema.required) {
    if (evt[field] === undefined || evt[field] === null || evt[field] === '') {
      return `Missing required field: ${field}`;
    }
  }
  if (evt.eventType !== 'clinical.measurement') return 'Invalid eventType';
  if (evt.schemaVersion !== '1.0') return 'Invalid schemaVersion';
  if (!Number.isInteger(evt.sequenceNumber) || evt.sequenceNumber < 0) return 'Invalid sequenceNumber';
  if (typeof evt.parameter?.value !== 'number' || Number.isNaN(evt.parameter.value)) {
    return 'parameter.value must be a number';
  }
  return null;
}

test('accepts a valid LOINC+UCUM clinical measurement event', () => {
  const valid = {
    eventId: 'evt-001',
    eventType: 'clinical.measurement',
    schemaVersion: '1.0',
    sequenceNumber: 1,
    tenantId: 'hospital-001',
    patientId: 'patient-001',
    encounterId: 'encounter-001',
    deviceId: 'monitor-001',
    parameter: {
      code: '8867-4',
      name: 'heart-rate',
      value: 82,
      unit: '/min',
    },
    measurementTime: '2026-12-05T06:00:00Z',
    receivedTime: '2026-12-05T06:00:01Z',
    quality: { status: 'valid', source: 'medical-device' },
    source: { protocol: 'HL7', adapter: 'drager-vista120' },
  };
  assert.equal(validateEvent(valid), null);
});

test('rejects event missing sequenceNumber or with non-numeric value', () => {
  const bad = {
    eventId: 'evt-002',
    eventType: 'clinical.measurement',
    schemaVersion: '1.0',
    tenantId: 'hospital-001',
    patientId: 'patient-001',
    encounterId: 'encounter-001',
    deviceId: 'monitor-001',
    parameter: { code: '8867-4', name: 'heart-rate', value: '82', unit: '/min' },
    measurementTime: '2026-12-05T06:00:00Z',
    receivedTime: '2026-12-05T06:00:01Z',
    quality: { status: 'valid', source: 'medical-device' },
    source: { protocol: 'HL7', adapter: 'drager-vista120' },
  };
  assert.notEqual(validateEvent(bad), null);
});
