function removeDup(s) {
    let out = "";
    for (const ch of s) {
        if (out.indexOf(ch) === -1) {
            out += ch;
        }
    }
    return out;
}
// or 
function removeDup2(s) {
    return [...s].filter((ch, idx, arr) => arr.indexOf(ch) === idx).join("");
}
console.log(removeDup("banana")); // "ban"
console.log(removeDup("hello world")); // "helo wrd"
console.log(removeDup2("banana")); // "ban"
console.log(removeDup2("hello world")); // "helo wrd"
export {};
//# sourceMappingURL=ep7.js.map