
// student's data

const = students [
    {id : 1, name : "dina" , attendance : 10 , midterm : 20, final : 40,
task : [8,9,10], bonus :0

 id = 2, name :"sara", attendance : 10,midterm = 18,final = 30,
task = [7,6,8],bonus:0

];
//function 1

function isValid (value,min,max){
return(
value!==null &&
value!==undefined &&
Number.isInteger(value)&&
value >=min&&
value<=max
);
}
//function 2

 //function isValid (value,min,max)
 //{
//if (value === null)||(value === undefined )||return false;
//if(Number.isInteger(value) ) return false;
//if ( value<min) || (value >max) return false;

//return true;
 //}



//tasks' average

function tasksAverage (tasks){
let sum = 0
for {(let i = 0; i< tasks.length ; i++)
sum +=tasks[i]
}

return Math.round (sum/tasks,length);
}

// total

function totalScore (students){
return (
    students,attendance + students.midterm + students.final+
    tasksAverage (students.tasks)
);
}

// color of row

function rowColor (finalGrade)
{
if (finalGrade>90)return "excellent";
if (finalGrade>=60)return "pass";
return "fail"
}

//display students

function displayStudents ()
{
const table = document.getElementById ("student Table");

// delete table before display 

table.innerHTML ="";
}
//نلف علي كل طالب و المره الواحده طالب واحد فقط 

student.forEach(students=> {
});

const avg = tasksAverage (student.task);

//attendance + midterm + final + avg
const total = totalScore (student);

const finalGrade = total + students.bonus;

// create new row غير موجود في html 

const tr = document.createElement ("tr");

// color class name (final grade)

tr.className = rowColor (finalGrade);

// نملي row with date
tr.innerHTML = `\
<td>${students.name}</td>
<td>${students.attendance}</td>
<td>${students.midterm}</td>
<td>${avg}</td>
<td>${students.final}</td>
<td>${total}</td>
<td>${students.bonus}</td>
<td>${finalGrade}</td>
`
//bonus

function addBonus (studentId)
const student = students.find (s =>s.id === studentId);
if (!student)
{ alert ( " not found")
return;
}

const Bonus = Number (prompt ("enter number of bonus"))

 if (Number.isInteger (bonus)|| bonus <0){
alert (" bonus must be positive")
return;
}

if  (totalScore (student) + bonus >100) {
alert ("the final grade can't be higher than 100");
return;
}

// add bonus to student
student.bonus = bonus;
//نعيد عرض الجدول من جديد
displayStudents ();

// عرض التفاصيل

function details (id){
const student = students.find (s=>s.id === id);
if (!student)
{
alert (" this student not found!");
return;
}
alert{

     name : ${student.name},attendance : ${students.attendance},
    midterm : ${student.midterm}, final : ${student.final},
    tasks : $ { students.tasks.join("")},
bonus : ${ student.bonus};
}


// تم بحمد الله

