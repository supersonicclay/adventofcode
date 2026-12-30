function sum(x) {
  return x.reduce((a, b) => a + b, 0);
}
function mul(x) {
  return x.reduce((a, b) => a * b, 1);
}
function max(x) {
  return x.reduce((a, b) => Math.min(a, b), x[0]);
}

const p2s = ([r, c]) => `${r},${c}`;
const s2p = (s) => s.split(",").map(Number);

const dirs = {
  U: ([r, c]) => [r - 1, c],
  R: ([r, c]) => [r, c + 1],
  D: ([r, c]) => [r + 1, c],
  L: ([r, c]) => [r, c - 1],
};

function findCenter(corners, graph) {
  corners = [...corners];

  if (corners.length !== 4) {
    console.error("Couldn't find 4 corners!", midEdges);
    return;
  }
  console.log("corners", corners);

  const cornerCombos = [
    [corners[0], corners[1]],
    [corners[1], corners[2]],
    [corners[2], corners[3]],
    [corners[3], corners[0]],
    [corners[0], corners[2]],
    [corners[1], corners[3]],
  ];

  const midEdges = [];
  for (const [n1, n2] of cornerCombos) {
    const midpoint = findMidpoint(
      n1,
      n2,
      graph,
      Math.floor(Math.sqrt(graph.size)),
      3,
    );
    if (midpoint) {
      midEdges.push(midpoint);
    }
  }
  console.log("midEdges", midEdges);

  if (midEdges.length !== 4) {
    console.error("Couldn't find 4 mid edge nodes!", midEdges);
    return;
  }

  const edgeCombos = [
    [midEdges[0], midEdges[1]],
    [midEdges[1], midEdges[2]],
    [midEdges[2], midEdges[3]],
    [midEdges[3], midEdges[0]],
    [midEdges[0], midEdges[2]],
    [midEdges[1], midEdges[3]],
  ];

  for (const [n1, n2] of edgeCombos) {
    const midpoint = findMidpoint(
      n1,
      n2,
      graph,
      Math.floor(Math.sqrt(graph.size)),
      4,
    );
    if (midpoint) {
      return midpoint;
    }
  }
}

function reachable(n, dest, path, graph, gas, requiredEdges) {
  // console.log("reachable", n, dest, [...path], gas);

  if (gas === 0) {
    // console.log("ran out of gas", n);
    return undefined;
  }

  if (n === dest) {
    // console.log("found path", n);
    return path;
  }

  for (const n2 of graph.get(n)) {
    if (path.has(n2)) {
      continue;
    }

    if (graph.get(n2).size != requiredEdges && n2 !== dest) {
      continue;
    }

    const newPath = new Set(path);
    newPath.add(n2);
    const restOfPath = reachable(
      n2,
      dest,
      newPath,
      graph,
      gas - 1,
      requiredEdges,
    );
    if (restOfPath) {
      return restOfPath;
    }
  }
  return undefined;
}

function findMidpoint(n1, n2, graph, gas, requiredEdges) {
  // console.log("finding midpoint", n1, n2, "with gas", gas);

  const path = new Set();
  path.add(n1);
  const pathSet = reachable(n1, n2, path, graph, gas, requiredEdges);
  if (pathSet) {
    const pathArray = [...pathSet];
    // console.log("path", pathArray);
    // console.log("midpoint", pathArray[Math.floor(pathArray.length / 2)]);
    return pathArray[Math.floor(pathArray.length / 2)];
  } else {
    // console.log("no path");
    return undefined;
  }
}

function analyzeStuff(graph, sources, destinations) {
  console.log("srcs ", sources.size);
  console.log("dests ", destinations.size);
  const uDest = new Set([...destinations]);
  const uSrc = new Set([...sources]);
  const comm = new Set();
  for (const src of sources) {
    uDest.delete(src);
    if (destinations.has(src)) {
      comm.add(src);
    }
  }
  for (const dest of destinations) {
    uSrc.delete(dest);
  }
  console.log("unique dests ", uDest.size);
  console.log("unique srcs ", uSrc.size);
  console.log("comm ", comm.size);
  console.log("total ", uDest.size + uSrc.size + comm.size);

  // { 4 => 1521, 3 => 156, 2 => 4 } = 1681 nodes
  // 39 edges on each side
  // 41*41 = 1681
}

function traverse(n, graph, distance, maxDistance, distances) {
  // console.log("traverse", n);
  if (
    distance > maxDistance ||
    false
    // (graph.size === distances.size && max([...distances.values()]) === ) {
  ) {
    return;
  }

  if (distances.has(n) && distances.get(n) <= distance) {
    return;
  }

  distances.set(n, distance);

  for (const n2 of graph.get(n)) {
    traverse(n2, graph, distance + 1, maxDistance, distances);
  }
}

function main(file) {
  let result = 0;
  const input = require("fs").readFileSync(file, "utf-8");

  const sources = new Set();
  const destinations = new Set();
  const graph = new Map();

  for (const line of input.split("\n").filter(Boolean)) {
    const parts = line.split("-");
    const src = parts[0];
    sources.add(src);
    const dests = parts[1].split(",");
    for (const dest of dests) {
      destinations.add(dest);
      graph.set(src, (graph.get(src) ?? new Set()).add(dest));
      graph.set(dest, (graph.get(dest) ?? new Set()).add(src));
    }
  }

  // analyzeStuff(graph, sources, destinations);

  let byEdges = new Map();
  for (const [node, edges] of [...graph]) {
    byEdges.set(edges.size, (byEdges.get(edges.size) ?? new Set()).add(node));
  }
  // console.log(graph);
  // console.log(byEdges);

  const maxDistance = Math.floor(Math.sqrt(graph.size)) * 2 - 2;
  const minDistances = new Map();
  for (const corner of byEdges.get(2)) {
    const distances = new Map();
    traverse(corner, graph, 0, maxDistance, distances);
    for (const [n, distance] of distances) {
      minDistances.set(n, Math.min(distance, minDistances.get(n) ?? 99999999));
      // console.log(n, distance);
    }
  }
  let maxDistanceToCenter = 0;
  for (const [n, distance] of minDistances) {
    if (distance > maxDistanceToCenter) {
      maxDistanceToCenter = distance;
      result = n;
    }
  }
  // console.log(centerNode, maxDistanceToCenter);
  // console.log(minDistances);

  // findMidpoint("14", "31", graph, 5);

  // findMidpoint("4", "2", graph, 3, 3);
  // findMidpoint("2", "7", graph, 3, 3);
  // findMidpoint("7", "3", graph, 3, 3);
  // findMidpoint("3", "4", graph, 3, 3);

  // findMidpoint("4", "7", graph, 5, 3);
  // findMidpoint("4", "7", graph, 4, 3);

  // result = findCenter(byEdges.get(2), graph);

  console.log(result);
}

main("example1.txt");
console.log("expected 6");
main("example2.txt");
console.log("expected 17");
main("exercise1.txt"); // 1252
