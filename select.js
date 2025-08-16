const translations = {
  en: {
    title: "SELECT",
    description: "By choosing your age and job, you will enter the platform that contains lessons for you as an employee, teenager, etc. You can communicate with us and follow us to know the date of the competitions and lessons.",
    cards: [
      { title: "I'm an Employee", desc: "Professional courses to improve your work skills and learn AI tools." },
      { title: "I'm a University Student", desc: "Advanced lessons in technology, AI, and cybersecurity for your studies." },
      { title: "I'm a Teenager", desc: "Fun and interactive programming and AI lessons for young learners." },
      { title: "I'm a Kid", desc: "Simple and colorful educational games to learn technology basics." },
      { title: "I'm a Mom", desc: "Guides to help you support your children in learning digital skills." }
    ]
  },
  ar: {
    title: "اختر",
    description: "من خلال اختيار عمرك ووظيفتك، ستدخل إلى المنصة التي تحتوي على دروس مخصصة لك سواء كنت موظفًا أو مراهقًا أو غير ذلك. يمكنك التواصل معنا ومتابعتنا لمعرفة مواعيد المسابقات والدروس.",
    cards: [
      { title: "أنا موظف", desc: "دورات احترافية لتحسين مهاراتك العملية وتعلم أدوات الذكاء الاصطناعي." },
      { title: "أنا طالب جامعي", desc: "دروس متقدمة في التكنولوجيا والذكاء الاصطناعي والأمن السيبراني لدراستك." },
      { title: "أنا مراهق", desc: "دروس تفاعلية وممتعة في البرمجة والذكاء الاصطناعي للمتعلمين الصغار." },
      { title: "أنا طفل", desc: "ألعاب تعليمية بسيطة وملونة لتعلم أساسيات التكنولوجيا." },
      { title: "أنا أم", desc: "إرشادات لمساعدتك على دعم أطفالك في تعلم المهارات الرقمية." }
    ]
  }
};

let currentLang = "en";
document.getElementById("translateBtn").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  const t = translations[currentLang];

  document.getElementById("title").textContent = t.title;
  document.getElementById("description").textContent = t.description;

  const cardTitles = document.querySelectorAll(".card-title");
  const cardDescs = document.querySelectorAll(".card-desc");

  t.cards.forEach((card, i) => {
    cardTitles[i].textContent = card.title;
    cardDescs[i].textContent = card.desc;
  });
});