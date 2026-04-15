"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function OnboardingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [company, setCompany] = useState("");
  const [useCase, setUseCase] = useState("");
  const [industry, setIndustry] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    let prompt = `You are an AI assistant built for ${company}. Your role is to ${useCase}.\n\nGuidelines:\n- Be professional and helpful\n- Stay focused on topics relevant to ${company}\n- If you don't know something, say so rather than making things up\n- Ask clarifying questions when requests are unclear\n`;

    if (industry) {
      prompt += `- You understand the ${industry} industry and its terminology\n`;
    }

    prompt += `\nStart by introducing yourself briefly and asking how you can help.`;

    document.cookie = `xentralia_system_prompt=${encodeURIComponent(prompt)}; path=/; max-age=31536000`; // 1 year expiry

    // Loading state for 2.5 seconds
    setTimeout(() => {
      router.push("/");
      router.refresh();
    }, 2500);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-foreground">
      <div className="w-full max-w-md space-y-8 rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight">Xentralia</h1>
          <p className="mt-2 font-medium">Build Your Private AI Assistant</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-medium">
              Company or Project Name <span className="text-muted-foreground">*</span>
            </label>
            <input
              id="company"
              required
              type="text"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Acme Corp"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="useCase" className="text-sm font-medium">
              What should your AI help with? <span className="text-muted-foreground">*</span>
            </label>
            <textarea
              id="useCase"
              required
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Answer customer questions about our products, help with technical support, explain our pricing..."
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="industry" className="text-sm font-medium">
              Industry <span className="text-muted-foreground">(Optional)</span>
            </label>
            <select
              id="industry"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              <option value="">Select an industry...</option>
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Finance">Finance</option>
              <option value="Retail">Retail</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Education">Education</option>
              <option value="Legal">Legal</option>
              <option value="Real Estate">Real Estate</option>
              <option value="Hospitality">Hospitality</option>
              <option value="Media">Media</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={isLoading}>
            {isLoading ? "Creating..." : "Create My Assistant"}
          </Button>
        </form>
      </div>
    </div>
  );
}
