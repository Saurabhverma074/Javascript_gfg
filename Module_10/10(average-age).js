const familyMembers=[
    {
        name:"saurabh",
        age:21
    },
    {
        name:"prakash",
        age:56
    },
    {
        name:"pooname",
        age:30
    },
    {
        name:"padma",
        age:52
    }
]

const totalage=familyMembers.reduce(
    (acc,cur)=>acc+cur.age,0)

   
   const averageAge=totalage/familyMembers.length;
    console.log(averageAge);