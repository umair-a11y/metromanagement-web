"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function RfpForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Server action goes here
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center p-8 bg-muted/20 rounded-2xl border border-border">
        <h3 className="font-heading text-2xl font-bold mb-4">Thank you.</h3>
        <p className="text-muted-foreground">
          A licensed manager reviews every request personally. You will have a reply within one business day, and a written proposal shortly after a short call. No newsletter, no drip campaign, one human reply.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex-1">
            <div className={`h-2 rounded-full ${step >= i ? 'bg-primary' : 'bg-muted'}`}></div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-1">Step 1. Your community.</h3>
            <p className="text-muted-foreground mb-6">Tell us about the property you manage.</p>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="type">Corporation Type</Label>
              <select id="type" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm">
                <option value="">Select type...</option>
                <option value="townhouse">Townhouse</option>
                <option value="low-rise">Low-rise</option>
                <option value="mid-rise">Mid-rise</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="units">Number of Units</Label>
              <Input id="units" type="number" placeholder="e.g. 45" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City or Neighbourhood</Label>
              <Input id="city" placeholder="e.g. Mississauga" required />
            </div>
          </div>

          <Button type="button" onClick={handleNext} className="w-full sm:w-auto">Next Step</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-1">Step 2. Your situation.</h3>
            <p className="text-muted-foreground mb-6">What brings you to Metro Management?</p>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Current Status</Label>
              <select id="status" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm">
                <option value="">Select status...</option>
                <option value="self">Currently self-managed</option>
                <option value="firm">Currently with a management firm</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="end-date">Contract End Date (if known)</Label>
              <Input id="end-date" type="text" placeholder="e.g. October 2026" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fix">The one thing you most want fixed</Label>
              <Textarea id="fix" placeholder="What is the biggest pain point right now?" className="h-32" />
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={handlePrev}>Back</Button>
            <Button type="button" onClick={handleNext} className="flex-1 sm:flex-none">Next Step</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-1">Step 3. You.</h3>
            <p className="text-muted-foreground mb-6">Who should we contact?</p>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role on the Board</Label>
                <Input id="role" placeholder="e.g. President, Treasurer" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone (Optional)</Label>
              <Input id="phone" type="tel" />
            </div>

            <div className="flex items-start space-x-2 pt-4">
              <input type="checkbox" id="consent" className="mt-1" required />
              <Label htmlFor="consent" className="text-sm font-normal text-muted-foreground">
                I consent to Metro Management collecting this information to prepare a proposal and contact me regarding this request.
              </Label>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={handlePrev}>Back</Button>
            <Button type="submit" className="flex-1 sm:flex-none">Request Proposal</Button>
          </div>
        </div>
      )}
    </form>
  );
}
