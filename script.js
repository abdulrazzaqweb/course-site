// function test() {
//     let a = 10;
//     debugger; // execution pauses here
//     console.log(a);
//   }
//   test();
// const n=10;
// function a(){
//  const n=20;
//   function b(){
//     const n=9;
//     function c(){
//       console.log(n);
//     }c();
//   }b();
// }a();
const a=[];
 let b= a.sort((x,y)=>y-x);
 const promise= new Promise((resolve,reject)=>{
  if(b.length>0){
    resolve(b[1]);
  }
  else{
    reject("Array is empty");
  }

 });
 promise.then((data)=>{
  console.log(data);
 }).catch((error)=>{
  console.log(error);
 });



