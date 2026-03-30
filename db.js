let myDatabase = [];

function addData(id, taskName) {
    let newData = { 
        taskId: id, 
        name: taskName, 
        status: "pending" 
    };
    myDatabase.push(newData);
    console.log(taskName + " - Added !");
}

function markData(id) {
    for (let i = 0; i < myDatabase.length; i++) {
        if (myDatabase[i].taskId === id) {
            myDatabase[i].status = "completed"; 
            console.log("Task " + id + " - Marked!");
        }
    }
}

function deleteData(id) {
    myDatabase = myDatabase.filter(function(item) {
        return item.taskId !== id; 
    });
    console.log("Task " + id + " - Deleted!");
}

addData(1, "Read Book");
addData(2, "Drink Water");

markData(1);

deleteData(2);

console.log("Final Database: ", myDatabase);
