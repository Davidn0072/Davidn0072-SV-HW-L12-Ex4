const students = [
  { name: "Alice", grades: [85, 90, 78, 92] },
  { name: "Bob", grades: [88, 76, 95, 89] },
  { name: "Charlie", grades: [90, 88, 82, 85] },
  { name: "David", grades: [70, 65, 60, 72] },
  { name: "Eva", grades: [95, 92, 89, 94] },
  { name: "Frank", grades: [67, 72, 70, 75] },
  { name: "Grace", grades: [80, 85, 83, 87] },
  { name: "Helen", grades: [91, 89, 90, 93] },
  { name: "Ian", grades: [60, 55, 58, 62] },
  { name: "Julia", grades: [86, 84, 88, 90] },
  { name: "Kevin", grades: [73, 77, 79, 81] },
  { name: "Lena", grades: [94, 91, 96, 97] },
  { name: "Mike", grades: [66, 68, 65, 70] },
  { name: "Nina", grades: [87, 85, 84, 88] },
  { name: "Oscar", grades: [76, 79, 75, 80] },
  { name: "Paula", grades: [89, 86, 87, 90] },
  { name: "Quinn", grades: [55, 60, 58, 63] },
  { name: "Rachel", grades: [93, 95, 92, 96] },
  { name: "Steve", grades: [82, 80, 79, 83] },
  { name: "Tina", grades: [90, 88, 91, 94] }
];

const students_SMALL = [
  { name: "Alice", grades: [1, 2, 3, 4] },
  { name: "Bob", grades: [5, 6, 7, 8] },
  { name: "Charlie", grades: [9, 10, 11, 12] },
  { name: "David", grades: [13, 14, 15, 16] }
];

const titles = ["Student Name","Math", "English", "History", "ComputerScience"];

function BldTbl()
{
  let row,fRow,th,td = null;
  const tbl = document.createElement('table');
  tbl.style.borderCollapse = "collapse";
  document.body.appendChild(tbl);
  
  students.forEach((student, studentIndex) => {
    //console.log(`Student ${studentIndex + 1}: ${student.name}`);
    
    if (studentIndex==0)
    {
      fRow = document.createElement('tr');
      tbl.appendChild(fRow);
    }      
    row = document.createElement('tr');
    tbl.appendChild(row);

    if (studentIndex==students.length-1)
    {
      fRow = document.createElement('tr');
      fRow.id = "avgRow";
      tbl.appendChild(fRow);
    }      

    student.grades.forEach((grade, gradeIndex) => {
    //console.log(`  ${titles[gradeIndex]}: ${grade}`);

    if ((studentIndex==0))
    { 
      if ((gradeIndex==0))//student NAME COL
      {
        th = document.createElement('th');
        th.innerHTML = titles[gradeIndex];
        th.style.textAlign = "center"; 
        th.style.border = "1px solid black";
        th.style.padding = "10px";
        fRow.appendChild(th);
      }

      th = document.createElement('th');
      th.innerHTML = titles[gradeIndex+1];
      th.style.textAlign = "center"; 
      th.style.border = "1px solid black";
      th.style.padding = "10px";
      fRow.appendChild(th);
    }    

    if (studentIndex==students.length-1)
    {
      if ((gradeIndex==0))//student NAME COL
      {
        td = document.createElement('td');
        tbl.appendChild(fRow);
        td.style.textAlign = "center"; 
        td.id = -1;
      //td.innerHTML = 'Avarage';      
        fRow.appendChild(td);
        //td.style.border = "1px solid black";
        td.style.padding = "10px";        
      }

      td = document.createElement('td');
      tbl.appendChild(fRow);
      td.style.textAlign = "center"; 
      td.id = gradeIndex;
      //td.innerHTML = gradeIndex;      
      fRow.appendChild(td);
      //td.style.border = "1px solid black";
      td.style.padding = "10px";        
    }      
    
    if ((gradeIndex==0))//student NAME COL
    {
      td = document.createElement('td');
      td.innerHTML = student.name;
      td.style.textAlign = "center"; 
      row.appendChild(td);
      td.style.border = "1px solid black";
      td.style.padding = "10px";        
    }  

    td = document.createElement('td');
    td.innerHTML = grade;
    td.style.textAlign = "center"; 
    row.appendChild(td);
    td.style.border = "1px solid black";
    td.style.padding = "10px";        
    });
//    console.log('---------------------');
  });
}

BldTbl();

function Calc(avg) {
  const count = students.length;
  
  students.forEach(student => {
    student.grades.forEach((grade, index) => {
      avg[index] += grade;
    });
  });
  
  for (let i = 0; i < avg.length; i++) {
    avg[i] = (avg[i] / count).toFixed(2); 
  }
}

function CalcAvg() {
  const avg = [0, 0, 0, 0];
  Calc(avg);

  const tr = document.getElementById("avgRow");
  const tds = tr.getElementsByTagName("td");

  for (let i = 0; i < tds.length; i++) {
    if (i == 0)
    {
      tds[i].style.fontWeight = 'Bold';
      tds[i].innerHTML = 'Avarage:';
    }
    else
      tds[i].innerHTML = avg[i-1];
  }
}

