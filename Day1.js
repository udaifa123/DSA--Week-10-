//✅ 1. Fibonacci – Recursion

function fibRec(n){
    if(n===0) return 0
    if(n===1) return 1
    return fibRec(n-1)+fibRec(n-2)
}
console.log("Recursion:",fibRec(5))


////////////////////////////////////////////////////////////////////////

//✅ 2. Fibonacci – Memoization
function fibMemo(n, dp = {}) {
if (n === 0) return 0;
if (n === 1) return 1;

if (dp[n] !== undefined) return dp[n];

dp[n] = fibMemo(n - 1, dp) + fibMemo(n - 2, dp);
return dp[n];
}

console.log("Memoization:",fibMemo(5))



//////////////////////////////////////////////////////////////////////////////////

//✅ 3. Fibonacci – Tabulation
function fibTab(n) {
if (n === 0) return 0;

const dp = new Array(n + 1);
dp[0] = 0;
dp[1] = 1;

for (let i = 2; i <= n; i++) {
dp[i] = dp[i - 1] + dp[i - 2];
}

return dp[n];
}


console.log("Tabulation:", fibTab(5)); 



/////////////////////////////////////////////////////////////////////////////////

//✅ 4. Fibonacci – Space Optimized

function fibOptimized(n) {
if (n === 0) return 0;
if (n === 1) return 1;

let prev2 = 0;
let prev1 = 1;

for (let i = 2; i <= n; i++) {
let curr = prev1 + prev2;
prev2 = prev1;
prev1 = curr;
}

return prev1;
}

console.log("Optimized:", fibOptimized(5)); 