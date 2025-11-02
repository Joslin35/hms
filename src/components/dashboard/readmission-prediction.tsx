"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getPatientReadmissionPrediction } from "@/app/actions";
import type { PredictPatientReadmissionInput, PredictPatientReadmissionOutput } from "@/ai/flows/predict-patient-readmission";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Patient } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, HeartPulse, Lightbulb, ClipboardCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  patientId: z.string(),
  medicalHistory: z.string().min(10, "Please provide more details."),
  currentCondition: z.string().min(10, "Please provide more details."),
  recentTreatments: z.string().min(10, "Please provide more details."),
  demographicInformation: z.string().min(10, "Please provide more details."),
});

type ReadmissionPredictionProps = {
  patient: Patient;
};

export function ReadmissionPrediction({ patient }: ReadmissionPredictionProps) {
  const { toast } = useToast();
  const [prediction, setPrediction] = React.useState<PredictPatientReadmissionOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientId: patient.id,
      medicalHistory: patient.medicalHistory,
      currentCondition: patient.currentCondition,
      recentTreatments: patient.recentTreatments,
      demographicInformation: patient.demographicInformation,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await getPatientReadmissionPrediction(values);
      setPrediction(result);
    } catch (error) {
      console.error("Prediction failed:", error);
      toast({
        title: "Prediction Failed",
        description: "An error occurred while generating the prediction. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const getLikelihoodBadgeVariant = (likelihood: string | undefined) => {
    switch (likelihood?.toLowerCase()) {
      case "high":
        return "destructive";
      case "moderate":
        return "secondary";
      default:
        return "default";
    }
  };


  if (prediction) {
    return (
      <div className="space-y-4">
        <Alert>
          <HeartPulse className="h-4 w-4" />
          <AlertTitle className="flex items-center gap-4">
            Prediction Result for {patient.name}
             <Badge variant={getLikelihoodBadgeVariant(prediction.readmissionLikelihood)}>
                {prediction.readmissionLikelihood}
            </Badge>
          </AlertTitle>
          <AlertDescription>
             The AI model has analyzed the patient's data and provided the following insights.
          </AlertDescription>
        </Alert>

        <div className="space-y-4 rounded-md border p-4">
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full bg-primary/10 p-2 text-primary">
                    <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                    <h3 className="font-semibold">Contributing Factors</h3>
                    <p className="text-sm text-muted-foreground">{prediction.factorsContributingToReadmission}</p>
                </div>
            </div>

            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full bg-accent/20 p-2 text-accent-foreground">
                    <ClipboardCheck className="h-5 w-5" />
                </div>
                <div>
                    <h3 className="font-semibold">Recommendations</h3>
                    <p className="text-sm text-muted-foreground">{prediction.recommendationsToPreventReadmission}</p>
                </div>
            </div>
        </div>
        
        <Button onClick={() => setPrediction(null)} variant="outline">
          Run New Prediction
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <p className="text-sm text-muted-foreground">
            Using patient data for <span className="font-semibold text-foreground">{patient.name}</span>. You can edit the information below before running the prediction.
        </p>
        <FormField
          control={form.control}
          name="currentCondition"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Condition</FormLabel>
              <FormControl>
                <Textarea rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="medicalHistory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Medical History</FormLabel>
              <FormControl>
                <Textarea rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="recentTreatments"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recent Treatments</FormLabel>
              <FormControl>
                <Textarea rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Prediction...</>
          ) : (
            "Run Prediction"
          )}
        </Button>
      </form>
    </Form>
  );
}
