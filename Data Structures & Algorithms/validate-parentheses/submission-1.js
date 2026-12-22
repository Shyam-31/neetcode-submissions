class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack =[];

        let pairs ={
            ')':'(',
            '}':'{',
            ']':'['
        };

        for (let char of s){

            if (char === '('|| char === '{'||char === '['){
                stack.push(char);
            }
            else{
                if (stack.length === 0 || stack.pop() !== pairs[char]){
                    return false;
                }
            }
        }
        return stack.length === 0;
    }
}
