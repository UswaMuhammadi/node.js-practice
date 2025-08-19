const arr1 = [10, -3, 25, -7, 0, 18, -12];

const squaredList=(arr)=>{
    const sqIntegers=arr.filter(num=>Number.isInteger(num) && num>0).map(x=>x*x)
    return sqIntegers;
};

const sqIntegers=squaredList(arr1);
console.log(sqIntegers);
