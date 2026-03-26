function reverse(val) {
    var rev = [];
    for (var i = val.length - 1; i >= 0; i--) {
        rev.push(val[i]);
    }
    console.log(rev);
    return rev;
}
var arr = [5, 3, 7, 4, 2];
reverse(arr);
