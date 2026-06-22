let n = 5;

for (let i = 1; i <= 5; i++) {
    let spasi = " ".repeat(5 - i);
    let bintang = "*".repeat(i * 2 - 1);

    console.log(spasi + bintang);
}

for(let i = n - 1 ; i >= 1; i--){
    let spasi = " ".repeat(n - i);
    let bintang = "*".repeat(i * 2 - 1);

    console.log(spasi + bintang);
}