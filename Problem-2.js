

function generateSeries(a) {
    let series = [];
    for (let i = 0; i < a; i++) {
        series.push(2 * i + 1); 
    }
    return series.join(", ");
}


console.log(generateSeries(1));
console.log(generateSeries(2)); 
console.log(generateSeries(3)); 
console.log(generateSeries(4)); 
console.log(generateSeries(7)); 
