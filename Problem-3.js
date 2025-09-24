

function generateSeries(a) {
    let series = [];

 
    if (a % 2 !== 0) {
        for (let i = 0; i < a; i++) {
            series.push(2 * i + 1);
        }
    } 
  
    else {
        for (let i = 0; i < a - 1; i++) {
            series.push(2 * i + 1);
        }
    }

    return series.join(", ");
}


console.log(generateSeries(1)); 
console.log(generateSeries(2)); 
console.log(generateSeries(3)); 
console.log(generateSeries(4)); 
console.log(generateSeries(5)); 
console.log(generateSeries(6)); 
