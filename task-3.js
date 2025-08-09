// function make_avg(number){
//     let sum = eval(number.join('+'));
//     let result = sum / number.length;
//     return result;
// }

// console.log(make_avg([1,2,3,4,5]));


//completed

// function make_avg(number) {
//     let sum = 0;
//     for (let i = 0; i < number.length; i++){
//         sum += number[i];
//     }
//     return sum / number.length;
// }


// console.log(make_avg([1, 2, 3, 4, 5]));


//completed

// function make_avg(number, al){
//     let sum = 0;
//     for (let i = 0;  i < number.length ; i++) {
//         sum += number[i];
//     }
//     return sum / al;
// }

//     const length = [1, 2, 3, 4];
// console.log(make_avg(length), length.length);


//completed



function make_avg(number, al){
    let sum = 0;
    for (const num of number) {
        sum += num;
    }
    return sum / al;
}

    const length = [1, 2, 3, 4, 5];
console.log(make_avg(length, length.length));






