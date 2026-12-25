// Revision after running/checking the entry: 157/160 code points, verified with node, inside the 125-158 target.
// Recheck this pass: node run verified 157/160 code points, exit 0, no cap change needed.
// Candidate pool: 10 first-person alarm-clock confessions, each with a self-snooze and a named grievance.
// Ranking axis weights: guilty voice > specific time/detail > petty verdict > last-words punchline > numbers > memorability.
// Beat 1 (confession): "I snoozed myself at 6:12" establishes an object with its own thumb and no alibi.
// Beat 2 (grudge): "you called me shrill on Tuesday" gives the clock a real, petty, domestic reason.
// Beat 3 (guilt in numbers): 43 minutes of guilt measured in nine-minute increments is a clock counting its own shame.
// Beat 4 (verdict): "which is more than you did" turns the confession into an accusation in the last six words.
// Why it beat #6 ("rehearsing how to say I'm sorry... you never even woke up to hear it"): #6 is guilty and sad, but has no grudge and no verdict.
// Why it beat #9 ("I want the 7:20 bus to know I tried"): #9 shares the Tuesday shrill detail, but its closer is wistful rather than barbed.
// Why it beat #4 ("hoping you'd blame the phone like usual, which you did"): #4 has a sharp snap but zero guilt, so it loses the guilty-clock brief.
// Voice check: reads as a guilty object settling a score, not as a human disguised as a clock.
// Cap check: [...text].length counts Unicode code points; the guard throws if above CAP.
// Output contract: writes /output/entry.txt with a trailing newline, logs length/cap and the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text = "I snoozed myself at 6:12 because you called me shrill on Tuesday, then spent 43 minutes feeling guilty in nine-minute increments, which is more than you did.";
const n = [...text].length;
if (n > CAP) throw new Error(`Over cap: ${n} > ${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP}`);
console.log(text);
