export function sortPrice(arr, type) {

  if (type == "high") {
    let sorted = arr.sort((a, b) => b.price - a.price);
    return sorted
  } else {
    let sorted = arr.sort((a, b) => a.price - b.price);
    return sorted
  }
}
