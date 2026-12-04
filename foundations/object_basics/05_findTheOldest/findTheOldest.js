const findTheOldest = function(oldest) {
    let age = oldest.map((guy) => guy.yearOfDeath - guy.yearOfBirth)
    function indexOfMax(age) {
        let max = age[0];
        let maxIndex = 0;
        for (let i = 1; i < age.length; i++) {
            if (age[i] > max) {
                maxIndex = i;
                max = age[i];
            }
        }
        return maxIndex;
    }
    return oldest[indexOfMax(age)]
};

// Do not edit below this line
module.exports = findTheOldest;
