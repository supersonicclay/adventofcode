function sum(x) {
  return x.reduce((a, b) => a + b, 0);
}

let ITERATIONS = 0;
let HIGHEST_DEPTH = 0;

function newButton(b) {
  let press;
  if (b === "[oct]") {
    press = (cur) => Number(cur.toString("8"));
  } else if (b === "[bksp]") {
    press = (curr) => Math.floor(curr / 10);
  } else if (b.indexOf("/") !== -1) {
    const operand = Number(b.slice(2, b.length - 1));
    press = (curr) => Math.floor(curr / operand);
  } else if (b.indexOf("*") !== -1) {
    const operand = Number(b.slice(2, b.length - 1));
    press = (curr) => Math.floor(curr * operand);
  } else if (b.indexOf("->") !== -1) {
    const a = b.slice(1, b.indexOf("->"));
    const sub = b.slice(b.indexOf("->") + 2, b.length - 1);
    press = (curr) => Number(curr.toString().replaceAll(a, sub));
  } else {
    // append
    const operand = Number(b.slice(1, b.length - 1));
    press = (curr) => curr * 10 + operand;
  }
  return {
    press,
    toString: () => b,
  };
}

function pressSequence(sequence, depth) {
  let display = 0;
  for (let i = 0; i < sequence.length; i++) {
    nextDisplay = sequence[i].press(display);
    if (nextDisplay <= 9999) {
      display = nextDisplay;
    }
  }
  return display;
}

function obtainableNumbers(buttons, obtainable, sequence, display, depth) {
  HIGHEST_DEPTH = Math.max(HIGHEST_DEPTH, depth);

  for (const b of buttons) {
    const newSequence = sequence.slice();
    newSequence.push(b);

    const nextResult = b.press(display);
    if (nextResult > 9999) {
      // don't follow if b will do nothing
      continue;
    }

    if (obtainable.has(nextResult)) {
      continue;
    } else {
      obtainable.add(nextResult);
    }

    obtainableNumbers(buttons, obtainable, newSequence, nextResult, depth + 1);
  }
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");
  const buttonStrings = input.split(" ");

  const buttons = buttonStrings.map(newButton);

  const obtainable = new Set([0]);
  try {
    obtainableNumbers(buttons, obtainable, [], 0, 1);
  } catch (e) {
    console.error(e);
  }
  result = sum([...obtainable]);

  console.error("!!! highest depth", HIGHEST_DEPTH);

  console.log(result);
}

// have to run with node --stack-size=4096 index.js
main("example1.txt");
console.log("expected 35332647");
main("exercise1.txt"); // 40190719
