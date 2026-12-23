class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = 1;
        let zeros = 0;
        for(const n of nums){
            if(n===0) zeros++;
            else product *= n;
        }
        return nums.map((n)=>{
            if(zeros>1) return 0;
            if(zeros === 1) return n === 0 ? product : 0;
            return product / n;
        })
    }
}
