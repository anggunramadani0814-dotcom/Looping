const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let total = 0;
let count = 0;
let nilai = "1";

rl.setPrompt("Masukkan nilai (Enter untuk selesai): ");
rl.prompt();

rl.on('line', (input) => {

    nilai = input;

    while (nilai !== "") {
        total += parseFloat(nilai);
        count++;
        break;
    }

    if (nilai === "") {
        if (count === 0) {
            console.log("Tidak ada data");
        } else {
            console.log("Total =", total);
            console.log("Rata-rata =", total / count);
        }

        rl.close();
    } else {
        rl.prompt();
    }
});