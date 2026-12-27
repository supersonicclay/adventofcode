const COLORS = ["r", "o", "y", "g", "b", "v"];

function satisfies(instructions, pattern) {
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === "?") {
      continue;
    }
    if (instructions[i % instructions.length] !== pattern[i]) {
      return false;
    }
  }
  return true;
}

function possible(pattern, instructionsish) {
  if (instructionsish.indexOf("?") === -1) {
    if (satisfies(instructionsish, pattern)) {
      return true;
    } else {
      return false;
    }
  }

  return COLORS.reduce((acc, c) => {
    const copy = instructionsish.replace("?", c);
    return acc || possible(pattern, copy);
  }, false);
}

function shortestInstruction(pattern) {
  for (
    let instructionsLength = 1;
    instructionsLength <= pattern.length;
    instructionsLength++
  ) {
    for (let offset = 0; offset < instructionsLength; offset++) {
      const instructionsish = pattern.slice(
        offset,
        offset + instructionsLength,
      );
      if (possible(pattern, instructionsish)) {
        return instructionsLength;
      }
    }
  }
  console.error("!!!!OH NOOOO!!!!", pattern);
  return 9999999;
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");
  const lines = input.split("\n");

  for (const line of input.split("\n")) {
    const length = shortestInstruction(line);
    result += length;
  }

  console.log(result);
}

// console.log(str);
// console.log(str2);
// console.log(satisfies("ab", "abab"));
// console.log(satisfies("ab", "ababa"));
// console.log(satisfies("ab", "abac"));
// console.log(satisfies("ab", "a?aba"));

main("example1.txt");
console.log("expected 16");
main("exercise1.txt"); // 7862
