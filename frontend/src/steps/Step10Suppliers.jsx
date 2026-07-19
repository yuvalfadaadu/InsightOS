import React from 'react';
import { Truck } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, SelectField } from '../components/FormFields';
import { DELAY_TRENDS, HIKE_FREQUENCIES, BACKUP_AVAILABILITY } from '../data/initialFormData';

export default function Step10Suppliers({ data, update }) {
  return (
    <div>
      <StepHeader icon={Truck} title="Suppliers" subtitle="Vendor network resilience and pricing trends." />
      <FieldGrid>
        <TextField label="Active Vendors" type="number" value={data.activeVendors} onChange={(v) => update('activeVendors', v)} suffix="vendors" />
        <SelectField label="Delivery Delay Trend" value={data.deliveryDelayTrend} onChange={(v) => update('deliveryDelayTrend', v)} options={DELAY_TRENDS} />
        <SelectField label="Price Hike Frequency" value={data.priceHikeFrequency} onChange={(v) => update('priceHikeFrequency', v)} options={HIKE_FREQUENCIES} />
        <SelectField label="Backup Vendor Availability" value={data.backupVendorAvailability} onChange={(v) => update('backupVendorAvailability', v)} options={BACKUP_AVAILABILITY} />
      </FieldGrid>
    </div>
  );
}
