var evalRPN = function(tokens) {
  let stack=[];
  const opertaion={
    "+":(a,b)=>a+b,
    "-":(a,b)=>a-b,
    "*":(a,b)=>a*b,
    "/":(a,b)=>Math.trunc(a/b)
  }

  for(let i=0;i<tokens.length;i++){
    if(!["+","-","/","*"].includes(tokens[i])){
        stack.push(Number(tokens[i]));
    }
     else{
        let num1=stack.pop();
        let num2=stack.pop();
        let ans=opertaion[tokens[i]](num2,num1);
        stack.push(ans);
     }    
  }  
  return stack;
};

console.log("evalRPN",evalRPN(["2", "1", "+", "3", "*"]))