let jumlah = 0;

for(let i = 2; i <= 10; i += 2){
    process.stdout.write(i.toString());

    if( i < 10){
        process.stdout.write(" + ");
    }
    
    jumlah += i;
}

console.log(" = " + jumlah);