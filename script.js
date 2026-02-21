function showSem(sem){			
let data={

// SEM 1
sem1:`
<div style="background:white;padding:25px;border-radius:14px;box-shadow:0 8px 25px rgba(0,0,0,0.15);">

<h2 style="margin-bottom:20px;">
Semester 1 
<span style="color:#c5a059;">(SGPA: 8.60)</span>
</h2>

<table style="width:100%;border-collapse:collapse;font-size:15px;">
<tr style="background:#1a2a44;color:white;">
<th style="padding:12px;text-align:left;">Subject</th>
<th style="padding:12px;text-align:center;">Grade</th>
</tr>

<tr class="row"><td>Professional English I</td><td class="grade">A+</td></tr>
<tr class="row"><td>Matrices and Calculus</td><td class="grade">O</td></tr>
<tr class="row"><td>Engineering Chemistry</td><td class="grade">A</td></tr>
<tr class="row"><td>Engineering Graphics</td><td class="grade">A</td></tr>
<tr class="row"><td>C Programming</td><td class="grade">A</td></tr>
<tr class="row"><td>FRE Lab</td><td class="grade">A+</td></tr>
<tr class="row"><td>CP Lab</td><td class="grade">A</td></tr>
</table>
</div>
`,

// SEM 2
sem2:`
<div style="background:white;padding:25px;border-radius:14px;box-shadow:0 8px 25px rgba(0,0,0,0.15);">

<h2 style="margin-bottom:20px;">
Semester 2 
<span style="color:#c5a059;">(SGPA: 9.00)</span>
</h2>

<table style="width:100%;border-collapse:collapse;font-size:15px;">
<tr style="background:#1a2a44;color:white;">
<th style="padding:12px;text-align:left;">Subject</th>
<th style="padding:12px;text-align:center;">Grade</th>
</tr>

<tr class="row"><td>Professional English II</td><td class="grade">A+</td></tr>
<tr class="row"><td>Maths II</td><td class="grade">O</td></tr>
<tr class="row"><td>Basic Electrical</td><td class="grade">A+</td></tr>
<tr class="row"><td>Physics</td><td class="grade">O</td></tr>
<tr class="row"><td>Python Programming</td><td class="grade">B+</td></tr>
<tr class="row"><td>Lab</td><td class="grade">A+</td></tr>
</table>
</div>
`,

// SEM 3
sem3:`
<div style="background:white;padding:25px;border-radius:14px;box-shadow:0 8px 25px rgba(0,0,0,0.15);">

<h2 style="margin-bottom:20px;">
Semester 3 
<span style="color:#c5a059;">(SGPA: 9.65)</span>
</h2>

<table style="width:100%;border-collapse:collapse;font-size:15px;">
<tr style="background:#1a2a44;color:white;">
<th style="padding:12px;text-align:left;">Subject</th>
<th style="padding:12px;text-align:center;">Grade</th>
</tr>

<tr class="row"><td>Mathematics</td><td class="grade">O</td></tr>
<tr class="row"><td>Data Structures</td><td class="grade">O</td></tr>
<tr class="row"><td>Java Programming</td><td class="grade">A+</td></tr>
<tr class="row"><td>Microprocessor</td><td class="grade">A+</td></tr>
<tr class="row"><td>Computer Networks</td><td class="grade">A</td></tr>
<tr class="row"><td>DS Lab</td><td class="grade">O</td></tr>
<tr class="row"><td>Java Lab</td><td class="grade">O</td></tr>
</table>
</div>
`,

// SEM 4
sem4:`
<div style="background:white;padding:25px;border-radius:14px;box-shadow:0 8px 25px rgba(0,0,0,0.15);">

<h2 style="margin-bottom:20px;">
Semester 4 
<span style="color:#c5a059;">(SGPA: 9.15)</span>
</h2>

<table style="width:100%;border-collapse:collapse;font-size:15px;">
<tr style="background:#1a2a44;color:white;">
<th style="padding:12px;text-align:left;">Subject</th>
<th style="padding:12px;text-align:center;">Grade</th>
</tr>

<tr class="row"><td>Discrete Mathematics</td><td class="grade">O</td></tr>
<tr class="row"><td>DAA</td><td class="grade">A+</td></tr>
<tr class="row"><td>Advanced Web Development</td><td class="grade">O</td></tr>
<tr class="row"><td>DBMS</td><td class="grade">A</td></tr>
<tr class="row"><td>Software Engineering</td><td class="grade">O</td></tr>
<tr class="row"><td>DBMS Lab</td><td class="grade">A+</td></tr>
<tr class="row"><td>Web Lab</td><td class="grade">O</td></tr>
</table>
</div>
`,

// SEM 5
sem5:`
<div style="background:white;padding:25px;border-radius:14px;box-shadow:0 8px 25px rgba(0,0,0,0.15);">

<h2 style="margin-bottom:20px;">
Semester 5 
<span style="color:#c5a059;">(SGPA: 9.42)</span>
</h2>

<table style="width:100%;border-collapse:collapse;font-size:15px;">
<tr style="background:#1a2a44;color:white;">
<th style="padding:12px;text-align:left;">Subject</th>
<th style="padding:12px;text-align:center;">Grade</th>
</tr>

<tr class="row"><td>Artificial Intelligence</td><td class="grade">O</td></tr>
<tr class="row"><td>Computer Architecture</td><td class="grade">A+</td></tr>
<tr class="row"><td>Operating Systems</td><td class="grade">O</td></tr>
<tr class="row"><td>FLAT</td><td class="grade">A+</td></tr>
<tr class="row"><td>Design Thinking</td><td class="grade">A+</td></tr>
<tr class="row"><td>AI Lab</td><td class="grade">A+</td></tr>
<tr class="row"><td>OS Lab</td><td class="grade">O</td></tr>
</table>
</div>
`
};

document.getElementById("semDisplay").innerHTML=data[sem];
}

function openCertificate(img){
window.open(img, "_blank");
}
function showPage(pageId, element){

let pages=document.querySelectorAll('.card');
pages.forEach(p=>p.classList.remove('active'));

let navItems=document.querySelectorAll('.nav-item');
navItems.forEach(n=>n.classList.remove('active'));

document.getElementById(pageId).classList.add('active');
element.classList.add('active');
}

function openGithub(){
window.open("PASTE_YOUR_GITHUB_LINK","_blank");
}