// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


 //function reverse(str) {
 //   let result=""
 //    for (let i = str.length - 1; i >= 0; i--) {
 //        result= result + str[i]

//   }
//                       return result;

//     }

 //   console.log(reverse("tamara")) ;
















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false



// function palindrome(word) {
//    let x=true;
//    for (let i = 0, j= word.length-1; i < word.length && j>=0; i++ ,j--) {
//            if(word[i] != word[j]){
//                x=false
//                break;
//            }
//    }
//    console.log(x)
//}

//   palindrome("saas")















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9


//function largest(arr) {
//     let max=arr[0]
//    for (let i= 1; i < arr.length; i++) {
//      if (arr[i] > max) {
//          max=arr[i]
//        }
//   }

//    console.log(max)
//}

//largest([8,9,2,6,9,15])

















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

// function factorial(num) {
//     let result=1
//     if (num > 0) {
//         for(let i=num; i> 1 ; i--)
//             result= result *i
//         console.log(result)
//     }
//     else{
//         console.log("enter a positive number ")
//     }
    
// }
// factorial(5)


















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)



// function integer(x) {
//     let s=true
//     if(x%1 !=0 || x<0 || x !== x ){
//         s= false
//     }
//     return s
// }


// function prime(num) {
//     if(integer(num)==false){
//         return false
//     }

//     let  x=true
//     if(num<=1){
//         x=false
//     }
//     for (let i = 2; i <= num/2; i++) {
//         if (num%i == 0 ) {
//             x=false
//             break
//         }
//     }
// return x
//     }

// console.log(prime("5.5"))
// console.log(prime("a"))
// console.log(prime(17))
// console.log(prime(10))
// console.log(prime(1))

















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]


// function remdu(arr) {
//     let out=[]
    
//     for (let i = 0; i < arr.length; i++) {
//         let found=false
//         for (let j = 0; j < out.length; j++) {
        
//         if(arr[i] == out[j]){
//             found = true
//             break
//         }
            
//         }
        
//                 if (found == false) {
                
//             out[out.length]=arr[i]

//         }
                    
//     }
//     console.log(out)
// }

// remdu([5,8,8,])
// remdu([5,"a",8,"a","b",5])















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55




// function missing(arr) {
//     let result
//     let current=0
//     let full = 100*101/2
//     for (let i = 0; i < arr.length; i++) {
//         current = current + arr[i]
//     }
//         result = full - current
//         console.log(result)
    
// }
// missing([
// 1,2,3,4,5,6,7,8,9,10,11,12,13,
// 14,15,16,17,18,19,20,21,22,23,
// 24,25,26,27,28,29,30,31,32,33,
// 34,35,36,37,38,39,40,41,42,43,
// 44,45,46,47,48,49,50,51,52,53,
// 54,56,57,58,59,60,
// 61,62,63,64,65,66,67,68,69,70,
// 71,72,73,74,75,76,77,78,79,80,
// 81,82,83,84,85,86,87,88,89,90,
// 91,92,93,94,95,96,97,98,99,100
// ])














// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

// function upper(string) {
//     let up = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']
//     let lower = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']

//     let result = ""

//     for (let i = 0; i < string.length; i++) {

//         let capitalize = false

//         if (i == 0 || string[i - 1] == " ") {
//             capitalize = true
//         }

//         if (capitalize) {

//             let changed = false

//             for (let j = 0; j < lower.length; j++) {

//                 if (string[i] == lower[j]) {
//                     result = result + up[j]
//                     changed = true
//                     break
//                 }
//             }

//             if (changed == false) {
//                 result = result + string[i]
//             }

//         } else {
//             result = result + string[i]
//         }
//     }

//     console.log(result)
// }

// upper("wow wow wow")















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


// function anagrams(word1, word2) {

//     if (word1.length != word2.length) {
//         return false
//     }

//     for (let i = 0; i < word1.length; i++) {

//         let count1 = 0

//         let count2 = 0

//              for (let j = 0; j < word1.length; j++) {

//             if (word1[i] === word1[j]) {
//                 count1++
//             }

//         }

//         for (let j = 0; j < word2.length; j++) {

//              if (word1[i] === word2[j]) {
//                 count2++
//             }

//         }

//         if (count1 != count2) {
//             return false
//         }

//     }

//     return true
// }

// console.log(anagrams("listen", "silent"))
// console.log(anagrams("hello", "world"))


















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]



// function split(arr, size) {
//         let result=[]  
//         let arr2=[]

//     for (let i = 0; i < arr.length; i++) {
        
//         arr2[arr2.length]=arr[i]
//         if (arr2.length == size) {
//             result[result.length]=arr2
//             arr2=[]
            
//         }
    
//     }
//         if (arr2.length > 0  ){
//             result[result.length]=arr2
//             arr2=[]
//         }
//     console.log(result)
// }

// split([1, 2, 3, 4, 5, 6, 7], 3)
// split([1,2,3], 3)















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


// function sum(arr, num) {
//     let result 
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i+1; j < arr.length; j++) {
//             if (arr[i]+arr[j]===num) {
//                 result=[arr[i],arr[j]]
//                 return result
                
//             }
            
//         }
        
//     }
// }

// console.log(sum([10, 5, 2, 7, 8, 3], 10))















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

// function rotate(arr, num) {
//     let result=[]
    
//     num=num%arr.length
        
//     for (let i = num; i <= arr.length-1; i++) {
    
//         result[result.length]=arr[i]
//     }
//     for (let j = 0; j <= num-1; j++) {
//             result[result.length]=arr[j]
            
//         }
    
//     console.log(result)
// }
// rotate([1, 2, 3, 4, 5,6], 2)
// rotate([1, 2, 3, 4, 5,6], 8)
















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]



// function common(arr1, arr2) {
//    let result=[]
   
//     for (let i = 0; i < arr1.length; i++) {
//        let found=false
//         for (let j = 0; j < arr2.length; j++) {
//             for (let k = 0; k < result.length; k++) {
//                 if (result[k]=== arr1[i]) {
//                     found=true
//                     break
//                 }}
//                 if (arr1[i] === arr2[j] && found==false ) {
//                 result[result.length]=arr1[i]
//                 break
                
//             }

            
        
            
//         }
//     }
//     console.log(result)
// }
// common([1, 2, 3, 4], [3, 4, 5, 6])
// common([1,2,2,3], [2,4])















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }



//function countCharacterFrequency(str) {
//  let result = {};

//  for (let i = 0; i < str.length; i++) {
//      let char = str[i];
//
//      if (result[char]) {
//        result[char]++;
//       } else {
//          result[char] = 1;
//     }
//  }

 //  return result;
//}

//console.log(countCharacterFrequency("programming"));
























// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

// function isArr(x) {

//     if (typeof x == "object" && x.length !== undefined) {

//              return true

//     }

//         return false
// }


// function flatten(arr) {

//     let result = []

//         function flat(arr2) {

//              for (let i = 0; i < arr2.length; i++) {



//                 if (isArr(arr2[i])) {

//              flat(arr2[i])

//             } else {


//                  result[result.length] = arr2[i]

//             }

//         }

//     }

//     flat(arr)

//     return result
// }


// console.log(flatten([1, [2, 3], [4, [5, 6]]]))


















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


// function long(sentence) {

//     let current = ""
//     let long = ""

//     for (let i = 0; i < sentence.length; i++) {

//         if (sentence[i] != " ") {
//             current = current + sentence[i]
//         }

//         if (sentence[i] === " " || i === sentence.length - 1) {

//             if (current.length > long.length) {
//                 long = current
//             }

//             current = ""
//         }
//     }

//     console.log(long)
// }

// long("The quick brown fox jumped over the lazy dog")
















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'




// function most(arr) {

//     let count = 0
//     let result = arr[0]

//     for (let i = 0; i < arr.length; i++) {

//         let count2 = 0

//         for (let j = 0; j < arr.length; j++) {

//             if (arr[i] == arr[j]) {
//                 count2++
//             }

//         }

//         if (count2 > count) {
//             count = count2
//             result = arr[i]
//         }

//     }

//     return result
// }

// console.log(most([1, 2, 3, 2, 2, 4, 5, 2]))
// console.log(most(['a', 'b', 'c', 'a', 'b', 'a']))
















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




//function sortPeople(people) {

//   for (let i = 0; i < people.length; i++) {

//        for (let j = 0; j < people.length - 1 - i; j++) {
//
//            if (people[j].age > people[j + 1].age) {
//
//               let temp = people[j];
//              people[j] = people[j + 1];
//              people[j + 1] = temp;

//           }
//        }
//    }

//    return people;
//}

//let people = [
//    { name: "tamara", age: 27 },
//    { name: "mohammed", age: 18 },
//   { name: "rola", age: 29 },
//    { name: "roz", age: 25 }
//];

//console.log(sortPeople(people));








// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

// function fnr(str) {

//     for (let i = 0; i < str.length; i++) {

//         let count = 0

//              for (let j = 0; j < str.length; j++) {


//                 if (str[i] == str[j]) {
//                     count++


//             }

//         }

//         if (count == 1) {


//          return str[i]
//         }

//     }

//     return null
// }

// console.log(fnr("swiss"))
// console.log(fnr("aabbcc"))

















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

// function dif(arr1, arr2) {
//     let result = []

//     for (let i = 0; i < arr1.length; i++) {

//             let found = false

//                  for (let j = 0; j < arr2.length; j++) {


//              if (arr1[i] === arr2[j]) {
//                 found = true
//                 break
//             }

//         }

//         if (found == false) {
//             result[result.length] = arr1[i]
//         }

//     }

//     for (let i = 0; i < arr2.length; i++) {

//         let found = false



//             for (let j = 0; j < arr1.length; j++) {

//               if (arr2[i] === arr1[j]) {
//                 found = true
//                 break
//             }

//         }

//         if (found == false) {
//             result[result.length] = arr2[i]


//         }

//     }


//     return result
// }

// console.log(dif([1,2,3],[3,4,5]))