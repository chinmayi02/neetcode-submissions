class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encodedStr = "";
        for(const str of strs){
            const len = str.length;
            encodedStr += `${len}#${str}`;
        }
        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = [];
        let i = 0;
        // 5#Hello5#World
        while(i< str.length){
        const pos = parseInt(str.indexOf("#", i));
        const len = Number(str.slice(i , pos));
        i = pos + 1;
        const strs = str.slice(i, i+len);
        result.push(strs);
        i += len;
        }
        return result;
        
    }
}
