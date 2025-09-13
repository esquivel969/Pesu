"use server";

import { headers } from "next/headers";
import { analyzeSignup, AnalyzeSignupInput } from '@/ai/flows/fraud-detection-at-signup';

export async function checkFraud(email: string): Promise<{ isSuspicious: boolean; reason?: string }> {
  const headersList = headers();
  const ipAddress = headersList.get("x-forwarded-for") ?? "127.0.0.1";
  const userAgent = headersList.get("user-agent") ?? "unknown";

  const signupData: AnalyzeSignupInput = {
    ipAddress,
    userAgent,
    email,
    signupTimestamp: Date.now(),
  };

  try {
    const result = await analyzeSignup(signupData);
    return result;
  } catch (error) {
    console.error("Fraud detection failed:", error);
    // Fail open: if AI fails, assume not suspicious to not block legitimate users.
    return { isSuspicious: false };
  }
}
