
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


function main(file) {
    let result = 1;
    const input = require('fs').readFileSync(file, 'utf-8');
    const lines = input.split('\n');

    const counts = new Map();

    for (const line of input.split('\n')) {
        counts.set(line, counts.get(line) ? counts.get(line)+1 : 1);
    }

    const sortedByCount = [...new Map(
        [...counts].sort((a, b) => a[1]-b[1])
    )]

    for (let taken=0; taken<3; taken++) {
        result *= sortedByCount[taken][0]
    }

    console.log(result);
}

main('part1example.txt');
console.log('expected 193050');
main('part1exercise.txt'); // 544753692
