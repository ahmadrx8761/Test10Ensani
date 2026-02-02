const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");

if (!subject) {
    document.body.innerHTML =
        "<h2 style='text-align:center'>اول درس رو انتخاب کن</h2>";
    throw new Error("No subject");
}



const bank = {
    math: [
        { q: "کدام عدد طبیعی است؟", o: ["-2", "0", "3", "-5"], a: 2 },
        { q: "کدام عدد صحیح است؟", o: ["1.5", "-3", "2.7", "π"], a: 1 },
        { q: "کدام عدد گویاست؟", o: ["√2", "π", "3/4", "√3"], a: 2 },
        { q: "عدد صفر جزو کدام مجموعه است؟", o: ["صحیح", "طبیعی", "اول", "منفی"], a: 0 },
        { q: "حاصل 2³ چیست؟", o: ["4", "6", "8", "10"], a: 2 },
        { q: "حاصل 5² چیست؟", o: ["10", "15", "20", "25"], a: 3 },
        { q: "ریشه دوم 49؟", o: ["6", "7", "8", "9"], a: 1 },
        { q: "ریشه سوم 8 چیست؟", o: ["1", "2", "3", "4"], a: 1 },
        { q: "کدام عدد اول است؟", o: ["4", "6", "9", "11"], a: 3 },
        { q: "عدد اول نیست؟", o: ["2", "3", "5", "9"], a: 3 },

        { q: "حاصل 3×4؟", o: ["7", "10", "12", "14"], a: 2 },
        { q: "حاصل 20÷5؟", o: ["2", "4", "5", "10"], a: 1 },
        { q: "کدام عدد منفی است؟", o: ["3", "-2", "5", "0"], a: 1 },
        { q: "حاصل 10-3؟", o: ["5", "6", "7", "8"], a: 2 },
        { q: "حاصل 6+9؟", o: ["12", "13", "14", "15"], a: 3 },
        { q: "حاصل 15÷3؟", o: ["3", "4", "5", "6"], a: 2 },
        { q: "حاصل 7×2؟", o: ["12", "13", "14", "15"], a: 2 },
        { q: "حاصل 18÷6؟", o: ["2", "3", "4", "5"], a: 1 },
        { q: "حاصل 9+8؟", o: ["15", "16", "17", "18"], a: 2 },
        { q: "حاصل 20-12؟", o: ["6", "7", "8", "9"], a: 2 },

        { q: "25 درصد معادل کدام است؟", o: ["1/2", "1/3", "1/4", "3/4"], a: 2 },
        { q: "50 درصد یعنی؟", o: ["نصف", "دو برابر", "سه برابر", "ربع"], a: 0 },
        { q: "20 درصد 100؟", o: ["10", "20", "30", "40"], a: 1 },
        { q: "10 درصد 200؟", o: ["10", "15", "20", "25"], a: 2 },
        { q: "نسبت 2 به 4 ساده شده؟", o: ["1/2", "2/4", "4/2", "2"], a: 0 },
        { q: "نسبت 3 به 6؟", o: ["1/2", "2/3", "3/2", "6"], a: 0 },
        { q: "75 درصد برابر است با؟", o: ["1/2", "3/4", "1/4", "2/3"], a: 1 },
        { q: "درصد یعنی؟", o: ["بر صد", "بر ده", "بر هزار", "بر پنج"], a: 0 },
        { q: "40 درصد معادل؟", o: ["2/5", "1/4", "3/5", "4/5"], a: 0 },
        { q: "نسبت یعنی؟", o: ["جمع", "تفریق", "مقایسه", "تقسیم"], a: 2 }
    ],

    logic: [
        { q: "تصدیق یعنی؟", o: ["درک معنا", "حکم", "لفظ", "مفهوم"], a: 1 },
        { q: "تصور یعنی؟", o: ["حکم", "درک معنا بدون داوری", "قضیه", "نتیجه"], a: 1 },
        { q: "قضیه چیست؟", o: ["تصور", "جمله خبری", "لفظ", "مفهوم"], a: 1 },
        { q: "موضوع قضیه چیست؟", o: ["محمول", "لفظ", "آنچه حکم درباره آن است", "تصور"], a: 2 },
        { q: "مفهوم جزئی یعنی؟", o: ["یک مصداق مشخص", "چند مصداق", "کلی", "بی‌مصداق"], a: 0 },
        { q: "محمول چیست؟", o: ["موضوع", "حکم", "ویژگی نسبت داده شده", "لفظ"], a: 2 },
        { q: "جمله خبری؟", o: ["دستور", "سؤال", "قابل صدق و کذب", "احساسی"], a: 2 },
        { q: "کدام تصور است؟", o: ["زمین گرد است", "انسان فانی است", "درخت", "آب می‌جوشد"], a: 2 }
    ],

    persian: [
        { q: "نویسنده شاهنامه؟", o: ["سعدی", "فردوسی", "حافظ", "مولوی"], a: 1 },
        { q: "قالب شاهنامه؟", o: ["غزل", "مثنوی", "قصیده", "رباعی"], a: 1 },
        { q: "گلستان اثر کیست؟", o: ["حافظ", "فردوسی", "سعدی", "خیام"], a: 2 },
        { q: "واج چیست؟", o: ["کلمه", "صدا", "جمله", "فعل"], a: 1 },
        { q: "شعر تعلیمی یعنی؟", o: ["عاشقانه", "حماسی", "آموزشی", "طنز"], a: 2 }
    ],

    history: [
        { q: "هدف علم تاریخ؟", o: ["حدس", "شناخت گذشته", "داستان", "پیش‌بینی"], a: 1 },
        { q: "منبع دست اول؟", o: ["نظر", "تحلیل", "سند اصلی", "کتاب"], a: 2 },
        { q: "مورخ کیست؟", o: ["شاعر", "تاریخ‌نگار", "فیلسوف", "داستان‌نویس"], a: 1 },
        { q: "کتیبه چیست؟", o: ["نوشته سنگی", "نقاشی", "داستان", "سکه"], a: 0 },
        { q: "باستان‌شناسی یعنی؟", o: ["مطالعه آثار", "ادبیات", "فلسفه", "زبان"], a: 0 }
    ],

    english: [
        { q: "معنی book؟", o: ["دفتر", "کتاب", "مداد", "پاک‌کن"], a: 1 },
        { q: "جمع child؟", o: ["childs", "children", "childes", "child"], a: 1 },
        { q: "I ___ a student.", o: ["am", "is", "are", "be"], a: 0 },
        { q: "معنی teacher؟", o: ["دانش‌آموز", "معلم", "مدیر", "پزشک"], a: 1 },
        { q: "She ___ happy.", o: ["am", "is", "are", "be"], a: 1 }
    ]
};


function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
}


const usedKey = "used_" + subject;
let used = JSON.parse(localStorage.getItem(usedKey)) || [];

let available = bank[subject].filter(q => !used.includes(q.q));
if (available.length < 5) {
    used = [];
    available = [...bank[subject]];
}

const quiz = shuffle(available).slice(0, 5);


let index = 0;
let score = 0;
let locked = false;
const box = document.getElementById("quiz");

function showQuestion() {
    locked = false;

    if (index >= quiz.length) {
        localStorage.setItem(usedKey, JSON.stringify(used));
        box.innerHTML = `<h2>نمره شما: ${score * 20} از 100</h2>`;
        return;
    }

    const q = quiz[index];
    box.innerHTML = `
    <h3>سوال ${index + 1} از ${quiz.length}</h3>
    <p>${q.q}</p>
    ${q.o
      .map(
        (opt, i) =>
          `<button class="option" data-i="${i}">${opt}</button>`
      )
      .join("")}
    <div id="feedback"></div>
  `;

  document.querySelectorAll(".option").forEach(btn => {
    btn.onclick = () => checkAnswer(parseInt(btn.dataset.i), btn);
  });
}

function checkAnswer(choice, btn) {
  if (locked) return;
  locked = true;

  const q = quiz[index];
  const fb = document.getElementById("feedback");

  if (choice === q.a) {
    btn.classList.add("correct");
    fb.innerText = "✅ درست";
    score++;
  } else {
    btn.classList.add("wrong");
    fb.innerText = "❌ غلط";
    document.querySelectorAll(".option").forEach((b, i) => {
      if (i === q.a) b.classList.add("correct");
    });
  }

  used.push(q.q);

  setTimeout(() => {
    index++;
    showQuestion();
  }, 1000);
}

showQuestion();