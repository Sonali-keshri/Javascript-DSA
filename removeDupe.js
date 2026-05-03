let arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
// let set = new Set(arr)
// console.log("removed duplicates", set)

let j = 1;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === arr[i + 1]) {
        i++;
    } else {
        arr[j] = arr[i + 1];
        i++;
        j++;
    }
}
console.log("removed duplicates", arr)