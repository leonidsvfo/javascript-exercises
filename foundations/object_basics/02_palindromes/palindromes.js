const palindromes = (words) => {
    if (words.toLowerCase().replace(/\W/g, '') === words.split("").reverse().join("").toLowerCase().replace(/\W/g, '')) {
		return true
	} else {
	 	return false
	}
}


// Do not edit below this line
module.exports = palindromes;
