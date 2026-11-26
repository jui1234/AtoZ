// Input:  s = "abbaca"
// Output: "ca"

let removeExtra=function(s){
    let stack=[];
  for(let i=0;i<s.length;i++){
     if(s[i]!==stack[stack.length-1]){
        stack.push(s[i]);
     }else{
       stack.pop();
     }
  }
  return stack;
}

console.log("removeExtra",removeExtra("abbaca"))