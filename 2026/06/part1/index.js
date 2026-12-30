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
  if (distance > maxDistance) {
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
    }
  }
  let maxDistanceToCenter = 0;
  for (const [n, distance] of minDistances) {
    if (distance > maxDistanceToCenter) {
      maxDistanceToCenter = distance;
      result = n;
    }
  }

  console.log(result);
}

main("example1.txt");
console.log("expected 6");
main("example2.txt");
console.log("expected 17");
main("exercise1.txt"); // 1252
