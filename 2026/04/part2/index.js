const COLORS = ["r", "o", "y", "g", "b", "v"];

function satisfies(instructions, pattern) {
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === "?" || instructions[i % instructions.length] === "?") {
      continue;
    }
    if (instructions[i % instructions.length] !== pattern[i]) {
      return false;
    }
  }
  return true;
}

function possible(pattern, instructions, offset, instructionsLength) {
  const s = satisfies(instructions, pattern);
  if (!s) {
    return false;
  } else if (instructions.indexOf("?") === -1) {
    console.log("satisfies", instructions);
    return s;
  }

  return COLORS.reduce((acc, c) => {
    const copy = instructions.replace("?", c);
    return acc || possible(pattern, copy, offset, instructionsLength);
  }, false);
}

function shortestInstruction(pattern) {
  // const indexMap = {};
  // for (const c of COLORS) {
  //   indexMap[c] = [];
  // }
  // for (let i = 0; i < pattern.length; i++) {
  //   if (pattern[i] === "?") {
  //     continue;
  //   }
  //   indexMap[pattern[i]].push(i);
  // }
  // console.log(indexMap);

  for (
    let instructionsLength = 1;
    instructionsLength <= pattern.length;
    instructionsLength++
  ) {
    for (let offset = 0; offset < instructionsLength; offset++) {
      if (instructionsLength === 16 && offset === 0) {
        // console.log("======", "here");
      }
      const instructions = pattern.slice(offset, offset + instructionsLength);
      if (possible(pattern, instructions, offset, instructionsLength)) {
        return instructionsLength;
      }
    }
  }

  console.error("!!!!OH NOOOO!!!!", pattern.length);
  return 9999999;
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");
  const lines = input.replaceAll("\n", "");

  const length = shortestInstruction(lines);
  result += length;

  console.log(result);
}

main("example1.txt");
console.log("expected 16");
main("exercise1.txt"); // 1749
