

class Calculator {
    constructor(a, b, operation) {
        this.a = a;
        this.b = b;
        this.operation = operation.toLowerCase(); 
    }

    calculate() {
        switch (this.operation) {
            case "add":
            case "addition":
                return this.a + this.b;

            case "sub":
            case "subtract":
                return this.a - this.b;

            case "mul":
            case "multiply":
                return this.a * this.b;

            case "div":
            case "divide":
                if (this.b === 0) {
                    return "Error: Division by zero!";
                }
                return this.a / this.b;

            default:
                return "Invalid operation!";
        }
    }
}


let calc1 = new Calculator(10, 5, "add");
console.log("Result:", calc1.calculate()); 

let calc2 = new Calculator(10, 5, "division");
console.log("Result:", calc2.calculate()); 

let calc3 = new Calculator(10, 0, "div");
console.log("Result:", calc3.calculate()); 
