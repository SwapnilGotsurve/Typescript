//reverse the array using generics 

function reverse<T>(val: T[]) {
    const rev: T[] = []
    for (let i = val.length - 1; i >= 0; i--) {
        rev.push(val[i])
    }
    console.log(rev)
    return rev
}

const arr: number[] = [5, 3, 7, 4, 2]
reverse(arr)
