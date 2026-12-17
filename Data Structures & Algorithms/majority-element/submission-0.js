class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let x = 0;
        let count = 0;

        for(let y of nums){
            if(count === 0){
                x = y;
            }
            if(x === y){
                count++;
            }else{
                count--;
            }
        }
        return x;

    }
}
