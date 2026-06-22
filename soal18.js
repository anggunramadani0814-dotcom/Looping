const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan angka: ", (n) => {
    n = parseInt(n);

    for (let i = 1; i <= 5; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }

    rl.close();
});