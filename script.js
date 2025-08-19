// أيام الأسبوع من الأحد إلى الخميس
const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

// أسماء المعلمين (من الصورة)
const teachers = [
  "مهند محمد يحيى صلوي",
  "اياد سعدون بشكور",
  "جبران منقب جبران مخرش",
  "محمد سلمان علي فقيري",
  "احمد حسين ابراهيم زولي",
  "وائل فاروق محمد ابراهيم",
  "عبدالرحمن عيسى محمد أحمد",
  "محمد عبدالرحمن ابراهيم احمد",
  "فيصل محمد حسين المالكي",
  "احمد حاتم محمد فوده",
  "مصطفى عبدالعزيز مصطفى حسن",
  "محمد عبد الفتاح محمد عليه",
  "عطيه حسين علي جابر",
  "محمد حسين عواجي حكمي",
  "حسين حسن احمد مرعي",
  "يوسف شعبان حسين احمد",
  "احمد علي على شراحيلي",
  "احمد عيسى ابراهيم خرمي",
  "ماضي فواز محمد حكمي",
  "حسين سوادي",
  "رامي محمد ابراهيم عتين",
  "مشبب رميضي سعيد الشهري",
  "محمد علي السعيدي",
  "عبدالعزيز احمد محمد ابوجره",
  "محمد بن علي بن احمد شراحيلي",
  "حذيفه عبده عبدالله حمدي",
  "احمد بن جابر احمد مدخلي",
  "معاذ فرحان محمد الفيفي",
  "علي محمد حسين مجرشي",
  "عبدالوهاب احمد علاله زرير"
];

// حفظ الجدول في التخزين المحلي
function saveTable() {
  const rows = [];
  document.querySelectorAll("#tbody tr").forEach(tr => {
    const row = [];
    tr.querySelectorAll("td").forEach(td => {
      row.push(td.innerText.trim());
    });
    rows.push(row);
  });
  localStorage.setItem("dailyPrep", JSON.stringify(rows));
}

// تحميل بيانات الجدول
function loadTable() {
  return JSON.parse(localStorage.getItem("dailyPrep") || "[]");
}

// حفظ اسم المعلم المختار + عرضه فوق الجدول
function saveTeacherName() {
  const teacherName = document.getElementById("teacherName").value;
  localStorage.setItem("selectedTeacher", teacherName);
  document.getElementById("selectedTeacherName").textContent =
    teacherName ? "المعلم: " + teacherName : "";
}

// تحميل اسم المعلم المحفوظ + عرضه
function loadTeacherName() {
  const savedName = localStorage.getItem("selectedTeacher") || "";
  document.getElementById("teacherName").value = savedName;
  document.getElementById("selectedTeacherName").textContent =
    savedName ? "المعلم: " + savedName : "";
}

// إنشاء جدول التحضير
function buildTable() {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";
  const savedData = loadTable();

  for (let i = 0; i < days.length; i++) {
    const tr = document.createElement("tr");

    // اليوم
    const tdDay = document.createElement("td");
    tdDay.textContent = days[i];
    tr.appendChild(tdDay);

    // 8 حصص
    for (let j = 0; j < 8; j++) {
      const td = document.createElement("td");
      td.contentEditable = "true";
      tr.appendChild(td);
    }

    tbody.appendChild(tr);
  }

  // تحميل البيانات المحفوظة
  if (savedData.length) {
    document.querySelectorAll("#tbody tr").forEach((tr, rIndex) => {
      if (savedData[rIndex]) {
        tr.querySelectorAll("td").forEach((td, cIndex) => {
          td.innerText = savedData[rIndex][cIndex] || "";
        });
      }
    });
  }

  // ربط الحفظ عند أي تعديل
  document.querySelectorAll("#tbody td[contenteditable]").forEach(el => {
    el.addEventListener("input", saveTable);
  });
}

// حذف البيانات يوميًا إذا تغير التاريخ
const todayStr = new Date().toLocaleDateString("ar-EG");
const savedDate = localStorage.getItem("lastDate");
if (todayStr !== savedDate) {
  localStorage.removeItem("dailyPrep");
  localStorage.setItem("lastDate", todayStr);
}

// توليد خيارات أسماء المعلمين
function fillTeacherList() {
  const select = document.getElementById("teacherName");
  teachers.forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
}

// تهيئة التطبيق
fillTeacherList();
loadTeacherName();
buildTable();

// إعادة بناء الجدول عند منتصف الليل
function scheduleUpdate() {
  let now = new Date();
  let millisTillMidnight =
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0) - now;
  setTimeout(() => {
    buildTable();
    scheduleUpdate();
  }, millisTillMidnight);
}
scheduleUpdate();
