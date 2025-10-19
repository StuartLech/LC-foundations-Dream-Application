/* 
Dream Application: A simple console-based helper for planning a lifting session.
Audience: beginners planning barbell workouts.
Core idea: suggest a top set based on an estimated 1RM, then plan simple back‑off work.

PSEUDOCODE (overall):
define basic inputs (estimated 1RM, RPE target, reps)
compute a rough load suggestion using simple math
prepare a list of exercises for the day
build a plan object with properties and a helper method
print readable strings to the console for each step
*/


// 1. VALUES, DATA TYPES, & OPERATIONS
//    (numbers, strings, arithmetic, Math.round)
// PSEUDOCODE:
// Take e1RM and multiply by a simple factor to estimate load
// Round to nearest 5 for practical gym plates


const e1RM = 315;                  
const rpeTarget = 9;              
const topSetReps = 2;             
const lifterName = "Celia";       

// A rough estimate for an RPE 9 double :
let rawTopSet = e1RM * 0.92;      // operation: multiplication
let topSetRounded = Math.round(rawTopSet / 5) * 5; // operation: division, Math.round, multiplication

console.log("[Values/Ops] Estimated top set ≈", topSetRounded, "lbs");


//STRINGING CHARACTERS TOGETHER
//    (concatenation + template literals)
// PSEUDOCODE (strings):
// Compose a friendly instruction using both concatenation and a template literal


// concatenation
const greetLine = "[Strings] " + lifterName + ", today's goal is RPE " + rpeTarget + " x" + topSetReps + ".";
// template literal
const loadLine = `Aim for about ${topSetRounded} lbs on your top set.`;

console.log(greetLine);
console.log(loadLine);


// CONTROL STRUCTURES & LOGIC
//    (if/else, comparisons)
// PSEUDOCODE:
// If the estimated load is very high, nudge the user to warm up more
// Otherwise, give a standard reminder


if (topSetRounded >= 300) {  // comparison & if/else control flow
  console.log("[Control/Logic] Heavy day — add extra warm-up sets and rest a bit longer.");
} else {
  console.log("[Control/Logic] Standard warm-up and normal rest intervals are fine.");
}


// BUILDING ARRAYS
// PSEUDOCODE:
// - Start with the main barbell lifts
// - Add an accessory movement


const exercises = ["Squat", "Bench", "Deadlift"]; // build an array with a literal
exercises.push("Row");                             // using push to add (also acceptable while building)

console.log("[Arrays: build] Exercises for today:", exercises);


// USING ARRAYS
//    indexing, length, indexOf, slice, join, push/pop
// PSEUDOCODE:
// - Find where a particular lift is in the list
// - Make a small “upper body” subset using slice
// - Join names into a friendly sentence
// - Demonstrate stack-like edits (push/pop) and inspect length


const squatIndex = exercises.indexOf("Squat"); // using arrays: indexOf
console.log("[Arrays: use] 'Squat' index:", squatIndex);

const upperOnly = exercises.slice(1, 4);       // using arrays: slice (Bench, Deadlift, Row)
console.log("[Arrays: use] Upper-only subset:", upperOnly);

const prettyList = upperOnly.join(", ");       // using arrays: join
console.log("[Arrays: use] Today’s upper work:", prettyList);

// Quick stack-like edit demo:
exercises.push("Plank");                        // push
const removed = exercises.pop();               // pop
console.log("[Arrays: use] Pushed then popped:", removed, "| Now:", exercises, "| Count:", exercises.length);



// WORKING WITH LOOPS
//     for...of loop and forEach
// PSEUDOCODE:
// - Loop over accessories to build a numbered checklist
// - Use forEach to print coaching cues


// for...of loop builds a numbered checklist string
let checklist = "";
let count = 1;
for (const move of upperOnly) {           // LOOP: for...of over an array
  checklist += `${count}. ${move}\n`;     // STRINGING + TEMPLATE LITERALS inside the loop
  count++;                                 // OPERATION: increment
}
console.log("[Loops] Accessory checklist\n" + checklist);

// forEach prints short coaching cues for each movement
upperOnly.forEach(function(m) {           // LOOP: Array.prototype.forEach (classic function)
  console.log(`[Loops] Cue → ${m}: keep bracing & control tempo`);
});

// classic for loop to count total accessories
let totalAccessories = 0;
for (let i = 0; i < upperOnly.length; i++) { // LOOP: classic for
  totalAccessories = totalAccessories + 1;   // OPERATION: addition
}
console.log("[Loops] Accessory count (for loop):", totalAccessories);


// CREATING & USING OBJECTS
//    object literal with properties + a simple method
// PSEUDOCODE (objects):
// - Create a small plan object that holds data and a method to print a summary


const plan = {
  lifter: lifterName,                  // property
  topSet: { reps: topSetReps, rpe: rpeTarget, load: topSetRounded }, // nested object property
  accessories: upperOnly,              // property holding an array
  // method that references object properties
  summary: function() {
    // string concatenation + template literal inside a method (allowed in Unit 0)
    const accessoriesLine = this.accessories.join(", ");
    return `${this.lifter} — Top Set: ${this.topSet.reps} reps @ RPE ${this.topSet.rpe} ≈ ${this.topSet.load} lbs | Accessories: ${accessoriesLine}`;
  }
};

console.log("[Objects] Plan summary ->", plan.summary());


