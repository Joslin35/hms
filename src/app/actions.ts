'use server';

import { predictPatientReadmission } from '@/ai/flows/predict-patient-readmission';
import type { PredictPatientReadmissionInput, PredictPatientReadmissionOutput } from '@/ai/flows/predict-patient-readmission';

export async function getPatientReadmissionPrediction(input: PredictPatientReadmissionInput): Promise<PredictPatientReadmissionOutput> {
    return await predictPatientReadmission(input);
}
