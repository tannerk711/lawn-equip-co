"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";

const partsFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  equipmentModel: z.string().min(1, "Equipment model is required"),
  equipmentSerial: z.string().min(1, "Equipment serial number is required"),
  engineModel: z.string().optional(),
  engineSerial: z.string().optional(),
  partNumber: z.string().optional(),
  description: z.string().min(10, "Please describe the part you need"),
});

type PartsFormData = z.infer<typeof partsFormSchema>;

export function PartsRequestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PartsFormData>({
    resolver: zodResolver(partsFormSchema),
  });

  const onSubmit = async (data: PartsFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Parts request submitted:", data);

    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-brand-green-light rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-brand-green" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted!</h3>
        <p className="text-gray-600 mb-6">
          We&apos;ll check availability and get back to you within 1 business day.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Contact Information */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Contact Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="Your name"
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="phone">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="(208) 555-1234"
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Equipment Information */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Equipment Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="equipmentModel">Equipment Model *</Label>
            <Input
              id="equipmentModel"
              {...register("equipmentModel")}
              placeholder="e.g., Toro TimeCutter SS5000"
              className={errors.equipmentModel ? "border-red-500" : ""}
            />
            {errors.equipmentModel && (
              <p className="text-red-500 text-sm mt-1">{errors.equipmentModel.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="equipmentSerial">Equipment Serial # *</Label>
            <Input
              id="equipmentSerial"
              {...register("equipmentSerial")}
              placeholder="Found on ID plate"
              className={errors.equipmentSerial ? "border-red-500" : ""}
            />
            {errors.equipmentSerial && (
              <p className="text-red-500 text-sm mt-1">{errors.equipmentSerial.message}</p>
            )}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <Label htmlFor="engineModel">Engine Model (optional)</Label>
            <Input
              id="engineModel"
              {...register("engineModel")}
              placeholder="e.g., Kohler 7000 Series"
            />
          </div>
          <div>
            <Label htmlFor="engineSerial">Engine Serial # (optional)</Label>
            <Input
              id="engineSerial"
              {...register("engineSerial")}
              placeholder="Found on engine"
            />
          </div>
        </div>
      </div>

      {/* Part Information */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Part Information</h3>
        <div className="mb-4">
          <Label htmlFor="partNumber">Part Number (if known)</Label>
          <Input
            id="partNumber"
            {...register("partNumber")}
            placeholder="e.g., 110-6837-03"
          />
        </div>
        <div>
          <Label htmlFor="description">Description of Part Needed *</Label>
          <Textarea
            id="description"
            {...register("description")}
            placeholder="Describe the part you need, where it's located on the machine, and any other helpful details..."
            rows={4}
            className={errors.description ? "border-red-500" : ""}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-green hover:bg-brand-green-dark"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Parts Request"
        )}
      </Button>
    </form>
  );
}
