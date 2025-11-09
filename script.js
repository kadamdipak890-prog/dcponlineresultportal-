const students = {
  "D001": { name: "KADAM SNEHAL SNEHAL", marks: 50 },
  "D002": { name: "MORE RUSHIKESH KANTILAL", marks: 17 },
  "D003": { name: "KADAM DNYANESHWARI SANDIP", marks: 49 },
  "D004": { name: "MADHWAI SIDDHI BHAUSAHEB", marks: 49 },
  "D005": { name: "HARKAL ASMITA SANDIP", marks: 24 },
  "D006": { name: "KADAM JIDNYASA DNYANESHWAR", marks: 49 },
  "D007": { name: "PAGAR HARSHAD ASHOK", marks: 16 },
  "D008": { name: "KHANDEKAR GAURAV BHALCHANDRA", marks: 8 },
  "D009": { name: "GITE BHUSHAN SHARAD", marks: 4 },
  "D010": { name: "KADAM TANVI SAMADHAN", marks: 50 },
  "D011": { name: "GITE SAIRAJ RAVSAHEB", marks: 11 },
  "D012": { name: "GHANGHAV PRADNYA NARAYAN", marks: 50 },
  "D013": { name: "KALE SARTHAK VALMIK", marks: 30 },
  "D014": { name: "GHANGHAV SOHAM SANDIP", marks: 45 },
  "D015": { name: "KADAM SAMIKSHA DATTATRAY", marks: 47 },
  "D016": { name: "THAKARE OM DNYANESHWAR", marks: 15 },
  "D017": { name: "BHOKNAL ADESH ATMARAM", marks: 50 },
  "D018": { name: "KADAM SHIVAM ASHOK", marks: 11 },
  "D019": { name: "GORDE PREM SAMADHAN", marks: 12 },
  "D020": { name: "AHER OM DATTATRAY", marks: 8 },
  "D021": { name: "GANGURDE AADESH SANTOSH", marks: 28 },
  "D022": { name: "PIMPARKAR VAISHNAVI S.", marks: 49 },
  "D023": { name: "KADAM VAISHNAVI ARJUN", marks: 50 },
  "D024": { name: "JADHAV DARSHAN BALU", marks: 26 },
  "D025": { name: "GAIKWAD SUJIT DATTATRAY", marks: 9 },
  "D026": { name: "GADHE SURAJ ANNA", marks: 13 },
  "D027": { name: "GANGURDE PRATHMESH KAILAS", marks: 15 },
  "D028": { name: "GANGURDE SAI PAPPU", marks: 12 },
  "D029": { name: "KASEKAR JAYDIP VIJAY", marks: 33 },
  "D030": { name: "SHAIKH TAHIR TAIGGAB", marks: 44 },
  "D031": { name: "GANGURDE PRATHMESH NAVNATH", marks: 26 },
  "D032": { name: "WAKCHOURE RUTIK NANDU", marks: 10 },
  "D033": { name: "THAKARE SAMIR BALU", marks: 40 },
  "D034": { name: "PATHARE PANKAJ BHAUSAHEB", marks: 10 },
  "D035": { name: "KADAM MANOJ GANESH", marks: 16 },
  "D036": { name: "WAKCHOURE OM SURYAKANT", marks: 12 },
  "D037": { name: "GANGURDE ROSHAN SANTOSH", marks: 20 },
  "D038": { name: "GHOLAP SIDDESH BHARAT", marks: 26 },
  "D039": { name: "GANGURDE ADITY RAMNATH", marks: 22 },
  "D040": { name: "AJAGE VAISHNAVI TULSIRAM", marks: 21 },
  "D041": { name: "SHINDE ASHWINI", marks: 0 },
  "D042": { name: "KURHE OM ANIL", marks: 26 },
  "D043": { name: "NIKAM PRATIKSHA SANTOSH", marks: 30 },
  "D044": { name: "PAWAR SAKSHI", marks: 0 }
};

const totalMarks = 50;

// rank calculation
const ranked = Object.entries(students)
  .sort((a, b) => b[1].marks - a[1].marks)
  .map(([key, value], i) => ({ seat: key, rank: i + 1 }));

function showResult() {
  const seat = document.getElementById("seatInput").value.trim().toUpperCase();
  const selectedClass = document.getElementById("classSelect").value;
  const resultSection = document.getElementById("result-section");
  const table = document.getElementById("resultTable");

  if (!students[seat]) {
    alert("Invalid Seat Number! Please check and try again.");
    return;
  }

  if (!selectedClass) {
    alert("Please select class before viewing result!");
    return;
  }

  const data = students[seat];
  const percentage = ((data.marks / totalMarks) * 100).toFixed(2);
  const studentRank = ranked.find(r => r.seat === seat)?.rank || "-";

  document.getElementById("studentName").textContent = data.name;
  document.getElementById("studentClass").textContent = selectedClass;
  document.getElementById("studentRoll").textContent = seat;

  table.innerHTML = `
    <tr>
      <th>Subject</th>
      <th>Obtained Marks</th>
      <th>Total Marks</th>
      <th>Percentage</th>
      <th>Rank</th>
    </tr>
    <tr>
      <td>Physics</td>
      <td style="color:#009900;font-weight:bold;">${data.marks}</td>
      <td>${totalMarks}</td>
      <td>${percentage}%</td>
      <td>${studentRank}</td>
    </tr>
  `;

  resultSection.classList.remove("hidden");
}