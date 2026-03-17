
// let arr = [2,7,41,5,54]

//square of each number
// let double = arr.map((num)=>{
//     return num * num
// })

// max digit
// let max ;
// for(let i =0; i <= arr.length; i++){
//     if(arr[i] < arr[i+1]){
//         max = arr[i+1];
//     }
// }
// let max2 = Math.max(...arr)
// console.log(max2)

// let rev = arr.reverse()
// let rev2 = [];
// for (let i =arr.length ; i>=0; i--){
//    rev2.push(arr[i]);
// }

// console.log("loop",arr)
// console.log("buiitIn", rev)


// // largest and second largest
// let array = [4,6,2,8,1,8]
// let largest = array[0];
// let secLargest = array[0];
// for(let i =0; i <= array.length; i++){
//     if(largest < array[i+1]){
//        secLargest = largest;
//        largest = array[i+1];
//     }
        
//     if(secLargest < array[i+1] && array[i+1] < largest){
//         secLargest = array[i+1]
//     }
// }


// console.log("largest",largest)
// console.log("secLargest", secLargest)
// console.log("Try programiz.pro");


// let newarr = [4,2,1,5,2,5];
// newarr.sort();
// console.log("newarr", newarr)
// let set = new Set(newarr);
// console.log(newarr === set)


// let newArr2 = [4,2,1,5];

// function hasDuplicates(arr){
//     return new Set(arr).size !== arr.length;
// }

// console.log("hasDuplicates", hasDuplicates(newArr2))


// let nums = [0,0,1,1,1,2,2,3,3,4]

// let j = 0;
// for (let i =0; i< nums.length; i++){
//     if(nums[i] > nums[j]){
//         j++;
//         nums[j] = nums[i];
//     }
// }

// console.log("nums array", nums)
// console.log("unique nums", j+1)

// let arr = ["h", "e","l","l","o"];
// let j = arr.length -1;
// for(let i = 0; i < (arr.length/2); i++){
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     j--;
// }

// console.log("str", arr)

// best time to buy and sell stock
let price = [7,6,4,3,1]
let maxProfit = 0;
let minPrice = Infinity;

for(let i =0; i<price.length; i++){
    if(price[i] < minPrice){
        minPrice = price[i]
    }
    let profit = price[i] - minPrice;
    maxProfit = Math.max(maxProfit, profit);
}

console.log("Max Profit", maxProfit)