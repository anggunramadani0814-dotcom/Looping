const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan angka: ", (n) => {
    n = parseInt(n);

    for (let i = 1; i <= n; i++) {
        let baris = "";

        for (let j = 1; j <= n; j++) {

            if (i === 1 && j === 1) {
                baris += "* ";
            } else {
                baris += (i * j) + " ";
            }

        }

        console.log(baris);
    }

    rl.close();
});