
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
                for (let size = 1; size < grid.length && size < grid[0].length; size++) {
                    // shift clockwise
                    for (let shift = 0; shift < size; shift++) {
                        const trr = r + shift;
                        const trc = c + size - shift;
                        const brr = trr + size - shift;
                        const brc = trc - shift;
                        const blr = brr - shift;
                        const blc = brc - size +  shift;

                        // if (r == 0 && size === 4 && shift==1) {
                        //     console.log('trying', r, c, size, shift, '---',
                        //         [trr, trc],
                        //         [brr, brc],
                        //         [blr, blc],
                        //         grid[trr][trc] === '#',
                        //         grid[brr][brc] === '#',
                        //         grid[blr][blc] === '#'
                        //     );
                        // }

                        if (
                            // in bounds
                            trr <= grid.length - 1 && trc <= grid[0].length &&
                            brr <= grid.length - 1 && brc <= grid[0].length &&
                            blr <= grid.length - 1 && blc <= grid[0].length &&
                            trr >= 0 && trc >= 0 &&
                            brr >= 0 && brc >= 0 &&
                            blr >= 0 && blc >= 0 &&

                            //tr
                            grid[trr][trc] === '#' &&
                            //br
                            grid[brr][brc] === '#' &&
                            //bl
                            grid[blr][blc] === '#'
                        ) {
                            // console.log('found', r, c, size, shift);
                            result++;
                        }
                        
                    }
                }
            }
        }
    }

    console.log(result);
}

main('1count1.txt');
main('1count2.txt');
main('1count3.txt');
main('1count4.txt');
console.log('expected 1');
main('example1.txt');
console.log('expected 6');
main('example2.txt');
console.log('expected 6');
main('example3.txt');
console.log('expected 196');
main('exercise.txt'); // 821
