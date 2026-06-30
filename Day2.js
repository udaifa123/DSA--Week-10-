//1. Fibonacci (DP)
//💻 Code (Tabulation)

function fib(n){
    if(n<=1) return n

    let dp = new Array(n+1)
    dp[0] = 0
    dp[1] = 1

    for(let i=2;i<=n;i++){
        dp[i] = dp[i-1] + dp[i-2]
    }

    return dp[n]
}

console.log(fib(6)) 




///////////////////////////////////////////////////////////////////////

//2. Climbing Stairs

function climbStairs(n){
    if(n<=2) return n

    let dp = new Array(n+1)
    dp[1] = 1
    dp[2] = 2

    for(let i=3;i<=n;i++){
        dp[i] = dp[i-1] + dp[i-2]
    }

    return dp[n]
}

console.log(climbStairs(5)) 




//////////////////////////////////////////////////////////

//3. Min Cost Climbing Stairs

function minCost(cost){
    let n = cost.length
    let dp = new Array(n)

    dp[0] = cost[0]
    dp[1] = cost[1]

    for(let i=2;i<n;i++){
        dp[i] = cost[i] + Math.min(dp[i-1], dp[i-2])
    }

    return Math.min(dp[n-1], dp[n-2])
}

console.log(minCost([10,15,20])) 




/////////////////////////////////////////////////////////////////////

//4. House Robber

function rob(nums){
    let n = nums.length
    if(n===1) return nums[0]

    let dp = new Array(n)
    dp[0] = nums[0]
    dp[1] = Math.max(nums[0], nums[1])

    for(let i=2;i<n;i++){
        dp[i] = Math.max(dp[i-1], dp[i-2] + nums[i])
    }

    return dp[n-1]
}

console.log(rob([2,7,9,3,1])) 




//////////////////////////////////////////////////////////////////////

//5. Space Optimized (Rolling Variables)
//💻 Code (Climbing Stairs)

function climb(n){
    if(n<=2) return n

    let prev2 = 1
    let prev1 = 2

    for(let i=3;i<=n;i++){
        let curr = prev1 + prev2
        prev2 = prev1
        prev1 = curr
    }

    return prev1
}

console.log(climb(5)) 




/////////////////////////////////////////////////////////////////

//6. Memoization (Top-Down)
//💻 Code (Fibonacci)

function fibMemo(n, memo={}){
    if(n<=1) return n
    if(memo[n]) return memo[n]

    memo[n] = fibMemo(n-1,memo) + fibMemo(n-2,memo)
    return memo[n]
}

console.log(fibMemo(6)) 