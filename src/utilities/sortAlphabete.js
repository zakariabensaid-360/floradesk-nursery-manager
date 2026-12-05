

export function sortAlphabete(arr, type) {

  if(type == "AtoZ") {
  let sorted = arr.sort((a, b) => a.name.localeCompare(b.name))
  return sorted 
  } else {
  let sorted = arr.sort((a, b) => b.name.localeCompare(a.name))
  return sorted 
  }
}

