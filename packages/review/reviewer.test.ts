import { describe, expect, it } from "vitest";

// Empty key forces the local LLM stub; dotenv never overrides a defined variable.
process.env.OPENAI_API_KEY = "";

describe("reviewStepOutput", () => {
  it("returns the review call's token usage so its cost is tracked", async () => {
    const { reviewStepOutput } = await import("./reviewer");
    const review = await reviewStepOutput("Analyze", "Goal: x\n1. a\n2. b");
    expect(review.usage?.prompt_tokens).toBeGreaterThan(0);
    expect(review.usage?.completion_tokens).toBeGreaterThan(0);
  });
});
