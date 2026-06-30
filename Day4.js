/////////////////////////////////////////////////////////////////////
//1. Longest Common Subsequence (LCS)

function lcs(str1,str2){
    let m=str1.length
    let n=str2.length

    let dp=Array.from({length:m+1},()=>
    Array(n+1).fill(0)
)

for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){

        if(str1[i-1]===str2[j-1]) {
            dp[i][j]=1+dp[i-1][j-1]
        }else{
            dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1])
        }
    }
}

return dp[m][n]
}

console.log("LCS:",lcs("abcde","ace"))




///////////////////////////////////////////////////////////////////////////////

//2. LCS (Print Subsequence

function printLCS(str1,str2){
    let m=str1.length
    let n=str2.length

    let dp=Array.from({length:m+1},()=>
    Array(n+1).fill(0)
)

for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){
        if(str1[i-1]===str2[j-1]){
            dp[i][j]=1+dp[i-1][j-1]
        }else{
            dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1])
        }
    }
}

let i=m,j=n
let result=[]

while(i > 0 && j > 0){
    if(str1[i-1]===str2[j-1]){
        result.push(str1[i-1])
        i--
        j--
    }else if(dp[i-1][j]>dp[i][j-1]){
        i--
    }else{
        j--
    }
}

return result.reverse().join("")
}

console.log("LCS String:",printLCS("abcde","ace"))




////////////////////////////////////////////////////////////////////////////

//3. Edit Distance

function editDistance(a, b) {
    let m = a.length;
    let n = b.length;

    let dp = Array.from({ length: m + 1 }, () =>
        Array(n + 1).fill(0)
    );

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {

            if (a[i - 1] === b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     
                    dp[i][j - 1],     
                    dp[i - 1][j - 1]  
                );
            }
        }
    }

    return dp[m][n];
}


console.log("Edit Distance:", editDistance("horse", "ros"));




////////////////////////////////////////////////////////////////////////

//4. Longest Palindromic Subsequence

function lps(str) {
    let n = str.length;
    let dp = Array.from({ length: n }, () =>
        Array(n).fill(0)
    );

    for (let i = 0; i < n; i++) {
        dp[i][i] = 1;
    }

    for (let len = 2; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {

            let j = i + len - 1;

            if (str[i] === str[j]) {
                dp[i][j] = 2 + (dp[i + 1][j - 1] || 0);
            } else {
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[0][n - 1];
}


console.log("LPS:", lps("bbbab")); 