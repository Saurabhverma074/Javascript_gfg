const employees=[
    {
        name:"prakash",
        numOfYear:5
    },
    {
        name:"ashish",
        numOfYear:3
    },
    {
        name:"riya",
        numOfYear:1
    }
]

// const result=employees.filter(employee=>employee.numOfYear>3 && employee.name);

const result=employees.filter(employee=>employee.numOfYear>3).map(employee=>employee.name);
console.log(result);