const add = function(a, b) {
  if ((a + b) === Number(a + b)) {
    return a + b
  } else {
    return 0;
  }
};

const subtract = function(a, b) {
	if ((a - b) === Number(a - b)) {
    return a - b
  } else {
    return 0;
  }
};

const sum = function(arr) {
	  if (arr.length > 1) {
      let sum = 0;
      for(let i = 0; i < arr.length; i++) {
        sum += arr[i];
      }
    return sum;
  } else if (arr.length === 1) {
    return arr[0]
  } else {
    return 0;
  }
};


const multiply = function(arr) {
	  if (arr.length > 1) {
      return arr.reduce((acc, item) => acc * item, 1);
  } else if (arr.length === 1) {
    return arr[0]
  } else {
    return 0;
  }
};

const power = function(a, b) {
  if ((a * b) === Number(a * b)) {
    let result = 1;
    for (let i = 0; i < b; i++) {
      result *= a;
    } 
    return result;
  } else {
    return 0;
  }
};
const factorial = function(num) {
	let result = num;
  
  if (num === 0 || num === 1) 
    return 1; 

  
  while (num > 1) {
    num--;
    result *= num;
  }
  return result
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
