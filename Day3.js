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




////////////////////////////////////////////////////////////////////////

//3. Minimum Path Sum (Full Working Code)

function minPathSum(grid) {
    let m = grid.length;
    let n = grid[0].length;

    let dp = Array.from({ length: m }, () => Array(n).fill(0));

    dp[0][0] = grid[0][0];

  
    for (let j = 1; j < n; j++) {
        dp[0][j] = dp[0][j - 1] + grid[0][j];
    }

    
    for (let i = 1; i < m; i++) {
        dp[i][0] = dp[i - 1][0] + grid[i][0];
    }

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] =
                grid[i][j] + Math.min(dp[i - 1][j], dp[i][j - 1]);
        }
    }

    return dp[m - 1][n - 1];
}


console.log(
    "Min Path Sum:",
    minPathSum([
        [1, 3, 1],
        [1, 5, 1],
        [4, 2, 1]
    ])
);



//////////////////////////////////////////////////////////////////////

//4. Minimum Path Sum (Space Optimized FULL)

function minPathSumOptimized(grid) {
    let m = grid.length;
    let n = grid[0].length;

    let dp = new Array(n);

    dp[0] = grid[0][0];

    for (let j = 1; j < n; j++) {
        dp[j] = dp[j - 1] + grid[0][j];
    }

    for (let i = 1; i < m; i++) {
        dp[0] += grid[i][0];

        for (let j = 1; j < n; j++) {
            dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
        }
    }

    return dp[n - 1];
}


console.log(
    "Min Path Optimized:",
    minPathSumOptimized([
        [1, 3, 1],
        [1, 5, 1],
        [4, 2, 1]
    ])
);




