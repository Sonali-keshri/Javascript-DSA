let arr1 = [2, 5, 6]
let arr2 = [1, 3, 4, 8]
let mergedArray = []


let i = j = k = 0;
while (i < arr1.length &&  j < arr2.length) {
    if (arr1[i] < arr2[j]) {
        mergedArray[k++] = arr1[i++];
        
    } else {
        mergedArray[k++] = arr2[j++]
        
    }
}
while ( j < arr2.length) {
    mergedArray[k++] = arr2[j++];
  
}
while (i < arr1.length) {
    mergedArray[k++] = arr2[i++];
    
}
console.log("Merged Sorted array", mergedArray)