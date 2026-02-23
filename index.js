function sortArray(array) {
  // Return a sorted array.
  let odd = [] 
  
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
      odd.push(array[i])
    }
  }
  odd.sort((a, b) => a - b)
  for (let i = 0; i < array.length; i++ ) {
    if (array[i] % 2 !== 0) {
      array[i] = odd.shift()
    }
  }
  return array
}