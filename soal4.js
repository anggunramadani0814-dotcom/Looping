let jumlah = 0;

for(let i = 1; i <= 5 ; i++){
    process.stdout.write(i + " ");
    jumlah += i;
}

console.log("= " + jumlah)