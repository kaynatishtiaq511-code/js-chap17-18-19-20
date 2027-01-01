//chapter # 17, 18,19,20
var arr= [[],[]];
var mulArr=[[0,1,2,3],[1,0,1,2],[2,1,0,1]]
console.log(mulArr)
for(var i=1; i<11; i++){
    console.log(i)
}
var tab=Number(prompt('Enter a TABLE number'));
var len=Number(prompt('Enter the length of the TABLE'));
for(var i=1; i<=len; i++){
   console.log(`${tab} * ${i} = ${tab*i}`)
}
var fruits = ['apple', 'banana', 'mango', 'orange','strawberry'];
for(var i=0; i<=fruits; i++){
    console.log(fruits)
}
for(var i=1; i<=15; i++){
    console.log(`Counting: ${i}`)
}
for(i=10; i>=1; i--){
    console.log(`Reverse Counting: ${i}`)
}
for(var i=0; i<=20; i+=2){
    console.log(`Even: ${i}`)
}
for(var i=1; i<=19; i+=2){
     console.log(`Odd: ${i}`)
}
for(var i=2; i<=20; i+=2){
     console.log(`${i} k`)
}
var arr=['cake', 'apple pie', 'cookie', 'chips', 'patties']
var user=prompt('Welcome to ABC Bakery. What do you want to order sir/maam?')
var found=false;
for(var i=0; i<arr.length; i++){
    if(arr[i] === user){
        found=true;
        console.log(`${user} is available at index ${i} in our bakery`)
    }
}
if(!found){
    console.log(`Sorry, ${user} is not available in our bakery`)
}
var arr=[24,53,78,91,12]
var largest=arr[0];
for(var i=0; i<arr.length; i++){
    if(arr[i] > largest){
        largest = arr[i];
    }
}
console.log(`Array items: ${arr}`)
console.log(`The largest number is ${largest}`)
var arr=[24,53,78,91,12]
var smallest=arr[0];
for(var i=0; i<arr.length; i++){
    if(arr[i] < smallest){
        smallest = arr[i];
    }
}
console.log(`Array items: ${arr}`)
console.log(`The smallest number is ${smallest}`)
for(var i=5; i<=100; i+=5){
    console.log(i)
}
var firstName=['sana', 'sidra', 'kasaf']
var lastName=['ali', 'ahmed', 'anus']
for (var i=0; i< firstName.length; i++){
        console.log(firstName[i], lastName[i])
}
