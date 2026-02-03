// return function(n) {
//     if (cache[n]) {
//                     return cache[n];
//  }else{
//       cache[n] = n + 20;
//                      return cache[n];
//     }
// };
// }
// let add = memoAdd();
// console.log(add(30));

// function memoAdd() {
//     let cache = {};
    
// return function (n) {
//     if (cache[n]) {
//     return cache[n];
// }else{
//     cache[n] = n + 333;
//     return cache[n];
// }
// }
// }
// let add = memoAdd ();
// console.log(add(333));
// function memoAdd() {
//     let cache = {};
    
//     return function (n) {
//         if (cache[n]) {
//             return cache[n];
//         }else{
//             cache[n] = n+ 44;
//             return cache[n];
//         }
//     };
// }
// let add  = memoAdd();
// console.log(add(44));

try{
      let y =1;
    let x= y + 20;
  
    console.log(x);
}catch(error){
    console.log("error occured");
}
