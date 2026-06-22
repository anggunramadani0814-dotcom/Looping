let jumlah = 0;

for(let i = 1; i <= 5; i += 2){
    process.stdout.write(i.toString());

    if( i < 5){
        process.stdout.write(" + ");
    }
    
    jumlah += i;
}

console.log(" = " + jumlah);