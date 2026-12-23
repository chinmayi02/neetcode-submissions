class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // let product = 1;
        // let zeros = 0;
        // for(const n of nums){
        //     if(n===0) zeros++;
        //     else product *= n;
        // }
        // return nums.map((n)=>{
        //     if(zeros>1) return 0;
        //     if(zeros === 1) return n === 0 ? product : 0;
        //     return product / n;
        // })
        let left = [], right = [], ans = [];
        let product = 1;
        for(let i=0;i<nums.length;i++){
            left[i]=product;
            product*=nums[i];
        }
        product=1;
        for(let i=nums.length-1; i>=0;i--){
            right[i]=product;
            product*=nums[i];
        }
        for(let i=0;i<nums.length;i++){
            ans[i]=left[i]*right[i];
        }
        return ans;
    }
}
