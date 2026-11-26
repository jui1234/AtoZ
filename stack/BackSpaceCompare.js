// Given two strings s and t, return true if they are equal after processing all the # characters as backspaces.

// A # means: delete the character immediately before it, if there is one.
// s = "ab#c"
// t = "ad#c"

var backspaceCompare = function(s, t) {
  let s1=[];
  let t1=[];

  for(let i=0;i<s.length;i++){
    if(s.charAt(i)!=='#'){
        s1.push(s[i]);
    }else{
        s1.pop();
        // s1.pop();
    }
    
  }
  
  for(let i=0;i<t.length;i++){
    if(t.charAt(i)!=='#'){
        t1.push(t[i]);
    }else{
        t1.pop();
        // s1.pop();
    }
    
  }
  return s1.join("") === t1.join("");
    
};

let s = "ab#c"
let t = "ad##c"

console.log("backspaceCompare",backspaceCompare(s,t))