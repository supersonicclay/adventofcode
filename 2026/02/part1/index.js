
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

function main(file) {
    let result = 0;
    const input = require('fs').readFileSync(file, 'utf-8');

    const program = input.split('\n')[0];

    let current = 'r'
    for (const step of program) {
        if (waypoints[step]<=waypoints[current]) {
            result += 6;
        }
        result += waypoints[step] - waypoints[current]
        // console.log(step);
        current = step;
        // console.log(result, step, current);
    }

    console.log(result);
}

main('part1example.txt');
console.log('expected 16');
main('part1exercise.txt'); // 3411
