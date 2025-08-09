function count_zero(binary){
    let count = 0;
    for(let i = 0; i < binary.length; i++){
        if (binary[i] === '0') {
            count++;
        }
    }
    return count;
}


console.log(count_zero('0100100010110'));


//completed


