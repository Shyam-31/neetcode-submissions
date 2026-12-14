class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length){
            return false;
        }
        let count = new Array(26).fill(0);

        for (let i = 0; i < s.length; i ++){
            let index = s.charCodeAt(i) - 97;
            count[index]++;
        }
        
        for (let i = 0; i < t.length; i++) {
            let index = t.charCodeAt(i) - 97;
            count[index]--;
        }
        
        for (let i = 0; i < 26; i++){
            if (count[i] !== 0){
                return false;
            }
        }
        return true;

    }
}
