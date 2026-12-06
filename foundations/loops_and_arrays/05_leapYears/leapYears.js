const leapYears = function(year) {
//if divisible by 4 and not divisible by 100, or divisible by 400, then it is a leap year
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {  
        return true;
    } else {
        return false;
    }           
};

// Do not edit below this line
module.exports = leapYears;
