function sum(x) {
  return x.reduce((a, b) => a + b, 0);
}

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
    const operand = Number(b.slice(1, b.length - 1));
    press = (curr) => curr * 10 + operand;
  }
  return {
    press,
    toString: () => b,
  };
}

function obtainableNumbers(buttons, pressed, acc) {
  if (pressed.length > 3) {
    console.error("!!!! OH NO !!!!");
    return;
  } else if (pressed.length === 3) {
    const result = pressed[2].press(pressed[1].press(pressed[0].press(0)));
    if (!acc.has(result)) {
      // console.log(
      //   result,
      //   pressed.map((b) => b.toString()),
      // );
    }
    acc.add(result);
    return;
  } else if (pressed.length === 2) {
    const result = pressed[1].press(pressed[0].press(0));
    if (!acc.has(result)) {
      // console.log(
      //   result,
      //   pressed.map((b) => b.toString()),
      // );
    }
    acc.add(result);
  } else if (pressed.length === 1) {
    const result = pressed[0].press(0);
    if (!acc.has(result)) {
      // console.log(
      //   result,
      //   pressed.map((b) => b.toString()),
      // );
    }
    acc.add(result);
  }

  for (const b of buttons) {
    const copy = pressed.slice();
    copy.push(b);
    obtainableNumbers(buttons, copy, acc);
  }
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");
  const buttonStrings = input.split(" ");

  const buttons = buttonStrings.map(newButton);

  const obtainable = new Set();
  obtainableNumbers(buttons, [], obtainable);
  result = sum([...obtainable]);

  console.log(result);
}

main("example1.txt");
console.log("expected 4268");
main("exercise1.txt"); // 26341
