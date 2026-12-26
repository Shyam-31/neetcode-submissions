
class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();

        // Count frequency
        for (let num of nums) {
            map.set(num, (map.get(num) || 0) + 1);
        }

        // Create buckets
        let buckets = Array.from(
            { length: nums.length + 1 },
            () => []
        );

        // Group numbers by frequency
        for (let [num, freq] of map) {
            buckets[freq].push(num);
        }

        // Collect top k elements
        let result = [];

        for (let i = buckets.length - 1; i >= 1; i--) {
            for (let num of buckets[i]) {
                result.push(num);

                if (result.length === k) {
                    return result;
                }
            }
        }

        return result;
    }
}
