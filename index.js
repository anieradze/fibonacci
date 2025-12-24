function fibonacciGenerator(n){

    let output =[];
    if(n===1){
        output=[0];
    }
    else if(n===2){
        output = [0,1];
    }else{
        output = [0,1];

        for(let i =2; i < n; i++){
            output.push(output[output.length-2]+output[output.length-1]);
        }
    }
    return output;
}
output = fibonacciGenerator(2);
console.log(output);


// function fibonacci(n) {
//     let sequence = [0, 1];
//     if (n <= 2) return sequence.slice(0, n);
//
//     for (let i = 2; i < n; i++) {
//         let nextNum = sequence[i - 1] + sequence[i - 2];
//         sequence.push(nextNum);
//     }
//     return sequence;
// }
//
// console.log(fibonacci(10));