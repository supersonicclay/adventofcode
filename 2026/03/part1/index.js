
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

function isCorner(grid, r, c) {
    return grid[r][c] === '#'
}

function main(file) {
    let result = 0;
    const input = require('fs').readFileSync(file, 'utf-8');
    const lines = input.split('\n');
    const grid = [];

    let r = 0;
    for (const line of input.split('\n')) {
        grid.push([]);

        for (const char of line.split('')) {
            grid[r].push(char);
        }
        r++;
    }

    for (let r = 0; r<grid.length; r++) {
        for (let c = 0; c<grid[0].length; c++) {
            // tl corner
            if (grid[r][c] === '#') {
                // check tr, br, and bl corners
                for (let size = 1; r+size < grid.length && c+size < grid[0].length; size++) {
                    if (
                        //tr
                        grid[r][c+size] === '#' &&
                        //br
                        grid[r+size][c+size] === '#' &&
                        //bl
                        grid[r+size][c] === '#'
                    ) {
                        // console.log(r, c, size);
                        result++;
                    }
                }
            }
        }
    }


    console.log(result);
}

main('example1.txt');
console.log('expected 5');
main('example2.txt');
console.log('expected 30');
main('exercise.txt'); // 270
