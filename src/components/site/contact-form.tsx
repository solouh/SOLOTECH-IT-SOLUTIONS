"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const serviceOptions = [
  "Web Development",
  "Software Development",
  "Managed IT Support",
  "Networking Solutions",
  "Cloud Services",
  "Cybersecurity",
  "App / SaaS Inquiry",
  "Something Else",
];

export function ContactForm() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSending(false);
    (event.target as HTMLFormElement).reset();
    toast.success("Message sent!", {
      description:
        "Thanks for reaching out — our team will get back to you within one business day.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-sm text-foreground">
            Full name <span className="text-sits-pink">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Juan Dela Cruz"
            className="h-11 border-input bg-card text-sm placeholder:text-muted-foreground/70 focus-visible:ring-[#e31e62]/30"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-sm text-foreground">
            Email address <span className="text-sits-pink">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="h-11 border-input bg-card text-sm placeholder:text-muted-foreground/70 focus-visible:ring-[#e31e62]/30"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className="text-sm text-foreground">
            Phone number
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+63 9xx xxx xxxx"
            className="h-11 border-input bg-card text-sm placeholder:text-muted-foreground/70 focus-visible:ring-[#e31e62]/30"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="service" className="text-sm text-foreground">
            What do you need?
          </Label>
          <select
            id="service"
            name="service"
            defaultValue={serviceOptions[0]}
            className="h-11 rounded-md border border-input bg-card px-3 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#e31e62]/30"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className="text-sm text-foreground">
          Message <span className="text-sits-pink">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project, issue or question..."
          className="resize-none border-input bg-card text-sm placeholder:text-muted-foreground/70 focus-visible:ring-[#e31e62]/30"
        />
      </div>

      <motion.div whileTap={{ scale: 0.98 }}>
        <Button
          type="submit"
          disabled={sending}
          className="group h-12 w-full bg-foreground font-semibold text-background transition-colors hover:bg-sits-pink disabled:opacity-70 sm:w-auto sm:px-10"
        >
          {sending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </Button>
      </motion.div>

      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <CheckCircle2 className="size-3.5 text-sits-pink" />
        This form is for inquiries — your message goes straight to our team.
        We respond within one business day.
      </p>
    </form>
  );
}
