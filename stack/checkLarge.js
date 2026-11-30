let checklarge=function(num1,num2){
    let stack=[];
    let max=-1;

    for(let i=0;i<num1.length;i++){
        for(let j=0;j<num2.length;j++){
            if(num2[j]>num1[i]){
             max=  Math.max(num2[j],max)
             num2[j]=0;
            }
            
        }
        stack.push(max);

    }
    return stack;
}

console.log("checklarge",checklarge([4,1,2],[1,3,4,2]))