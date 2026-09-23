// --- PCE Set Imports ---
import { pceQuestions as pce1 } from "./pceQuestions_set1";
import { pceQuestions as pce2 } from "./pceQuestions_set2";
import { pceQuestions as pce3 } from "./pceQuestions_set3";
import { pceQuestions as pce4 } from "./pceQuestions_set4";
import { pceQuestions as pce5 } from "./pceQuestions_set5";
import { pceQuestions as pce6 } from "./pceQuestions_set6";
import { pceQuestions as pce7 } from "./pceQuestions_set7";
import { pceQuestions as pce8 } from "./pceQuestions_set8";
import { pceQuestions as pce9 } from "./pceQuestions_set9";
import { pceQuestions as pce10 } from "./pceQuestions_set10";
import { pceQuestions as pce11 } from "./pceQuestions_set11";

// --- Math Set Imports ---
import { mathQuestions_set1 as math1 } from "./mathQuestions_set1";
import { mathQuestions_set2 as math2 } from "./mathQuestions_set2";
import { mathQuestions_set3 as math3 } from "./mathQuestions_set3";
import { mathQuestions_set4 as math4 } from "./mathQuestions_set4";
import { mathQuestions_set5 as math5 } from "./mathQuestions_set5";
import { mathQuestions_set6 as math6 } from "./mathQuestions_set6";
import { mathQuestions_set7 as math7 } from "./mathQuestions_set7";
import { mathQuestions_set8 as math8 } from "./mathQuestions_set8";
import { mathQuestions_set9 as math9 } from "./mathQuestions_set9";
import { mathQuestions_set10 as math10 } from "./mathQuestions_set10";
import { mathQuestions_set11 as math11 } from "./mathQuestions_set11";

// PCE Practice Sets Mapping (90 questions each)
export const pceSets: Record<string, typeof pce1> = {
  "1": pce1,
  "2": pce2,
  "3": pce3,
  "4": pce4,
  "5": pce5,
  "6": pce6,
  "7": pce7,
  "8": pce8,
  "9": pce9,
  "10": pce10,
  "11": pce11,
};

// Math Practice Sets Mapping (30 questions each)
export const mathSets: Record<string, typeof math1> = {
  "1": math1,
  "2": math2,
  "3": math3,
  "4": math4,
  "5": math5,
  "6": math6,
  "7": math7,
  "8": math8,
  "9": math9,
  "10": math10,
  "11": math11,
};

// Backward compatibility helper
export const allSets = pceSets;