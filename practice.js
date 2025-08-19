/*var person={
    name: "Uswa",
    age: 21,
    religion: "Islam",
    habits:{
        movies:{ 
        name: "counjuring",
        genre: "thriller",
        },
        gardening:"roses"
    }
};

console.log(person.habits.movies.genre);

*/

var myPlants=[
    {
        type:"flowers",
        list:[
            "roses",
            "lily",
            "sunflower"
        ],
    },
    {
        type:"trees",
        list:[
            "mango","dates"
        ],
    }
]

var result=myPlants[1].list[1];
console.log(result);