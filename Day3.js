///////////////////////////////////////////////////////////////
//1. Unique Paths

function uniquePaths(m, n) {
    let dp = Array.from({ length: m }, () => Array(n).fill(0));

    for (let i = 0; i < m; i++) dp[i][0] = 1;
    for (let j = 0; j < n; j++) dp[0][j] = 1;

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }

    return dp[m - 1][n - 1];
}


console.log("Unique Paths:", uniquePaths(3, 3));




/////////////////////////////////////////////////////////////////////////////
//2. Unique Paths (Space Optimized – FULL)

function uniquePathsOptimized(m, n) {
    let dp = new Array(n).fill(1);

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[j] = dp[j] + dp[j - 1];
        }
    }

    return dp[n - 1];
}


console.log("Unique Paths Optimized:", uniquePathsOptimized(3, 3));