import { createSignStabilizer } from "./signStabilizer";
import { addSign, addSpace, backspace, tokensToText } from "./composer";
import { interpret } from "./interpreter";
import { textToSigns } from "./textToSign";
import { normalizeLabel } from "./signLabels";

describe("signStabilizer", () => {
  it("commits once a sign is held long enough, and only once", () => {
    const s = createSignStabilizer({ holdMs: 500, minScore: 0.6 });
    expect(s.push("A", 0.9, 0).committed).toBeNull();
    expect(s.push("A", 0.9, 300).committed).toBeNull();
    expect(s.push("A", 0.9, 500).committed).toBe("A");
    expect(s.push("A", 0.9, 1200).committed).toBeNull(); // still held: no repeat
  });

  it("ignores low confidence and allows repeats after the hand drops", () => {
    const s = createSignStabilizer({ holdMs: 100, minScore: 0.6 });
    expect(s.push("L", 0.3, 0).progress).toBe(0);
    s.push("L", 0.9, 0);
    expect(s.push("L", 0.9, 100).committed).toBe("L");
    s.push(null, 0, 150); // hand lowered
    s.push("L", 0.9, 200);
    expect(s.push("L", 0.9, 300).committed).toBe("L");
  });

  it("treats the model's 'none' label as no hand", () => {
    const s = createSignStabilizer({ holdMs: 0 });
    expect(s.push("none", 0.99, 0).committed).toBeNull();
  });
});

describe("composer", () => {
  it("joins letters into words and keeps word signs", () => {
    let t = [];
    ["Me", "Name", "S", "M", "I", "T"].forEach((l) => (t = addSign(t, l)));
    expect(tokensToText(t)).toBe("me name smit");
  });

  it("supports space and backspace", () => {
    let t = addSign(addSign([], "H"), "I");
    t = addSpace(addSpace(t)); // double space collapses
    t = addSign(t, "Thankyou");
    expect(tokensToText(t)).toBe("hi thank you");
    expect(tokensToText(backspace(t))).toBe("hi");
  });
});

describe("interpreter", () => {
  it("greets, introduces and thanks", () => {
    expect(interpret("hello").intent).toBe("GREETING");
    const intro = interpret("me name smit");
    expect(intro.intent).toBe("INTRO");
    expect(intro.reply).toContain("Smit");
    expect(interpret("thank you").intent).toBe("THANKS");
  });

  it("searches with 'tell me'", () => {
    const r = interpret("tell me train");
    expect(r.action).toEqual({ type: "search", query: "train" });
  });

  it("prioritises help and shows the deaf card", () => {
    expect(interpret("not ok").action.type).toBe("help");
    expect(interpret("deaf").action.type).toBe("card");
  });

  it("asks to confirm an unknown word, then searches on yes", () => {
    const ask = interpret("delhi");
    expect(ask.pending).toEqual({ type: "confirmSearch", query: "delhi" });
    expect(interpret("yes", ask.pending).action).toEqual({ type: "search", query: "delhi" });
    expect(interpret("no", ask.pending).intent).toBe("CANCEL");
  });
});

describe("textToSign", () => {
  it("uses word signs where known and fingerspells the rest", () => {
    const steps = textToSigns("Thank you Raj!");
    expect(steps.map((s) => s.label)).toEqual(["ThankYou", "␣", "R", "A", "J"]);
    expect(steps[0].url).toBeTruthy();
  });

  it("has no image for Z but still shows the letter", () => {
    const [z] = textToSigns("z");
    expect(z).toMatchObject({ label: "Z", url: null });
  });

  it("matches model labels to sign names case-insensitively", () => {
    expect(normalizeLabel("Thankyou")).toBe(normalizeLabel("ThankYou"));
  });
});
