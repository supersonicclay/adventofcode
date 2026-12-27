function sum(x) {
  return x.reduce((a, b) => a + b, 0);
}

let ITERATIONS = 0;
let HIGHEST_DEPTH = 0;

function newButton(b) {
  let press;
  // let ignore = () => false;
  // let keepsZero = false;
  // let makesBigger = false;
  if (b === "[oct]") {
    press = (cur) => Number(cur.toString("8"));
    // ignore = (cur) => cur == 0;
  } else if (b === "[bksp]") {
    press = (curr) => Math.floor(curr / 10);
    // ignore = (cur) => cur == 0;
  } else if (b.indexOf("/") !== -1) {
    const operand = Number(b.slice(2, b.length - 1));
    press = (curr) => Math.floor(curr / operand);
    // ignore = (cur) => cur == 0;
  } else if (b.indexOf("*") !== -1) {
    const operand = Number(b.slice(2, b.length - 1));
    press = (curr) => Math.floor(curr * operand);
    // ignore = (cur) => cur == 0;
    // makesBigger = true;
  } else if (b.indexOf("->") !== -1) {
    const a = b.slice(1, b.indexOf("->"));
    const sub = b.slice(b.indexOf("->") + 2, b.length - 1);
    press = (curr) => Number(curr.toString().replaceAll(a, sub));
    // if (Number(a) !== 0) {
    //   ignore = (cur) => cur == 0;
    // }
  } else {
    // append
    const operand = Number(b.slice(1, b.length - 1));
    press = (curr) => curr * 10 + operand;
    // makesBigger = true;
  }
  return {
    press,
    toString: () => b,
    // keepsZero,
    // makesBigger,
  };
}

function pressSequence(sequence, depth) {
  let display = 0;
  for (let i = 0; i < sequence.length; i++) {
    // for (let i = sequence.length - 1; i >= 0; i--) {
    nextDisplay = sequence[i].press(display);
    if (nextDisplay <= 9999) {
      display = nextDisplay;
    }
    // if (depth === 3000) {
    //   console.log("press", display, sequence[i].toString());
    // }
  }
  // if (depth === 3000) {
  //   console.log(depth, display, sequence.map((b) => b.toString()).join(","));
  // }
  return display;
}

function obtainableNumbers(buttons, sequence, acc, visited, depth) {
  HIGHEST_DEPTH = Math.max(HIGHEST_DEPTH, depth);

  if (ITERATIONS++ >= 1000000) {
    if (ITERATIONS === 1000001) {
      console.error("!!! MAX !!!");
    }
    return;
  }

  // if (ITERATIONS % 100 === 0) {
  // console.log("visited", visited.size);
  // }

  const result = pressSequence(sequence, depth);
  // if (!acc.has(result)) {
  //   console.log(
  //     "FOUND",
  //     result,
  //     "with",
  //     sequence.map((b) => b.toString()).join(","),
  //   );
  // }
  acc.add(result);

  // if (sequence.length === 10) {
  //   return;
  // }
  // aaactual: 10301063 9707911 11106
  // aaactual: 13204820
  // expected: 35332647

  for (const b of buttons) {
    // const stepId = `${result}-->${b.toString()}`;
    let stepId = result;
    const newSequence = sequence.slice();
    newSequence.push(b);

    // visited = new Set([...visited]);
    // visited.add(stepId);

    const nextResult = pressSequence(newSequence, 0);
    stepId = nextResult;
    if (nextResult == result) {
      // if (b.press(result) > 9999) {
      // console.log(
      //   "not venturing",
      //   sequence.map((b) => b.toString()).join(","),
      //   b.toString(),
      //   result,
      //   nextResult,
      // );
      continue;
    }

    // don't follow the same result --> next button path
    // don't follow if next button doesn't change number
    if (acc.has(stepId)) {
      // console.log(`already looked at ${stepId}`);
      continue;
    }

    obtainableNumbers(buttons, newSequence, acc, visited, depth + 1);
  }
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");
  const buttonStrings = input.split(" ");

  const buttons = buttonStrings.map(newButton);

  const obtainable = new Set();
  try {
    obtainableNumbers(buttons, [], obtainable, new Set(), 1);
  } catch (e) {
    console.error("!!!", HIGHEST_DEPTH);
    console.error(e);
  }
  result = sum([...obtainable]);

  console.error("!!! highest depth", HIGHEST_DEPTH);

  console.log(result);
}

main("example1.txt");
console.log("expected 35332647");
// main("exercise1.txt"); // ?
