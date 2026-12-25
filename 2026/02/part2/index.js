
function sum(x) {
    return x.reduce((a,b)=>a+b, 0);
}
function mul(x) {
    return x.reduce((a,b)=>a*b, 1);
}

const p2s = ([r,c]) => `${r},${c}`;
const s2p = (s) => s.split(',').map(Number);

const dirs = {
    'U': ([r, c]) => ([r-1, c]),
    'R': ([r, c]) => ([r, c+1]),
    'D': ([r, c]) => ([r+1, c]),
    'L': ([r, c]) => ([r, c-1]),
}

const waypoints = {'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5};
const waypointNames = ['r','o','y','g','b','v'];

function main(file) {
    let result = 0;
    const input = require('fs').readFileSync(file, 'utf-8');

    const k = Object.keys(waypoints).length;

    const program = input.split('\n')[0];
    const programCounts = new Array(k).fill(0);
    const n = program.length;

    for (const p of program) {
        programCounts[waypoints[p]]++;
    }
    // console.log(programCounts);

    let current = 0;
    for (let i = 0; i < n; i++) {
        for (let j = current + k; j > current; j--) {
            // console.log(i, j);
            const consideredWaypointId = j % k;
            if (programCounts[consideredWaypointId] > 0) {
                // console.log('taking', waypointNames[consideredWaypointId]);
                programCounts[consideredWaypointId]--;
                result += j - current;
                current = consideredWaypointId;
                break;
            }
        }
    }

    console.log(result);
}

main('example.txt');
console.log('expected 32');
main('example2.txt');
console.log('expected 33');
main('example3.txt');
console.log('expected 55');
main('example4.txt');
console.log('expected 103');

main('exercise.txt'); // 5623
