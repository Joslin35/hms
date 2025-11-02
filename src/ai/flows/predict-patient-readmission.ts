'use server';

/**
 * @fileOverview Predicts the likelihood of patient readmission based on medical history and current condition.
 *
 * - predictPatientReadmission - A function that predicts patient readmission likelihood.
 * - PredictPatientReadmissionInput - The input type for the predictPatientReadmission function.
 * - PredictPatientReadmissionOutput - The return type for the predictPatientReadmission function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPatientReadmissionInputSchema = z.object({
  patientId: z.string().describe('The unique identifier for the patient.'),
  medicalHistory: z
    .string()
    .describe('The detailed medical history of the patient.'),
  currentCondition: z
    .string()
    .describe('The current condition and symptoms of the patient.'),
  recentTreatments: z
    .string()
    .describe('Details of the treatments the patient has recently received.'),
  demographicInformation: z
    .string()
    .describe('Demographic information of the patient, including age, gender, and location.'),
});
export type PredictPatientReadmissionInput = z.infer<
  typeof PredictPatientReadmissionInputSchema
>;

const PredictPatientReadmissionOutputSchema = z.object({
  readmissionLikelihood: z
    .string()
    .describe(
      'The predicted likelihood of patient readmission (e.g., High, Moderate, Low).'      
    ),
  factorsContributingToReadmission: z
    .string()
    .describe(
      'The key factors contributing to the predicted readmission likelihood.'
    ),
  recommendationsToPreventReadmission: z
    .string()
    .describe(
      'Specific recommendations to prevent readmission, tailored to the patient.'
    ),
});
export type PredictPatientReadmissionOutput = z.infer<
  typeof PredictPatientReadmissionOutputSchema
>;

export async function predictPatientReadmission(
  input: PredictPatientReadmissionInput
): Promise<PredictPatientReadmissionOutput> {
  return predictPatientReadmissionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictPatientReadmissionPrompt',
  input: {schema: PredictPatientReadmissionInputSchema},
  output: {schema: PredictPatientReadmissionOutputSchema},
  prompt: `You are an AI assistant that specializes in predicting patient readmission likelihood based on their medical history, current condition, and other relevant factors.

  Analyze the following information to predict the likelihood of readmission, identify key contributing factors, and provide specific recommendations to prevent readmission.

  Patient ID: {{{patientId}}}
  Medical History: {{{medicalHistory}}}
  Current Condition: {{{currentCondition}}}
  Recent Treatments: {{{recentTreatments}}}
  Demographic Information: {{{demographicInformation}}}

  Based on this information, provide a clear and concise prediction of readmission likelihood (High, Moderate, or Low), the key factors contributing to this prediction, and actionable recommendations to prevent readmission. Follow the schema to ensure the correct output.
  Remember to leverage all available information to provide the most accurate and helpful prediction.
  `,
});

const predictPatientReadmissionFlow = ai.defineFlow(
  {
    name: 'predictPatientReadmissionFlow',
    inputSchema: PredictPatientReadmissionInputSchema,
    outputSchema: PredictPatientReadmissionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
