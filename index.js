function sortArray(array) {
  // Return a sorted array.
  let odd = [] 
  
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 1) {
      odd.push(array[i])
    }
  }
  odd.sort()
  for (let i = 0; i < array.length; i++ ) {
    if (array[i] % 2 === 1) {
      array[i] = odd.shift()
    }
  }
  return array
}