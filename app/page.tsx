"use client";

const sections = [
  ["التخطيط والتنفيذ", "تحاضير وخطط دراسية منظمة وفق نواتج التعلم."],
  ["نواتج التعلم", "أعمال طلابية ومشاريع رقمية وقياس أثر."],
  ["البرمجة و Python", "اهتمام خاص بتعليم البرمجة والتفكير الحاسوبي."],
  ["التطوير المهني", "تدريب مهني من Meta وأكاديمية طويق."],
  ["تدريب الموهوبين", "خبرة كمدرب محترف في تنمية مهارات الموهوبين."],
  ["الشواهد والمرفقات", "صور، ملفات PDF، شهادات، وروابط Google Drive."],
];

const stats = [
  ["6", "محاور رئيسية"],
  ["Python", "تركيز برمجي"],
  ["Meta", "تدريب مهني"],
  ["طويق", "تطوير تقني"],
];

export default function Page() {
  return (
    <main dir="rtl" className="page">
      <nav className="nav">
        <div className="brand">ملف الشواهد الإلكتروني</div>
        <div className="navLinks">
          <span>الرؤية</span>
          <span>الشواهد</span>
          <span>الأثر</span>
        </div>
      </nav>

      <section className="hero">
        <div className="badge">ملف أداء وظيفي احترافي</div>
        <h1> عبدالوهاب محمد الحوالي الغامدي</h1>
        <p style={{fontSize:"18px",color:"#fbbf24",marginTop:"10px"}}>
مدرب برمجة Python | تدريب معتمد (Meta – أكاديمية طويق) | مدرب موهوبين
</p>
        <p className="subtitle">معلم المهارات الرقمية — مدرسة ذي النوريين</p>
        

        <div className="glass info">
          <p><b>مدير المدرسة:</b> فواز بن تركي اللويحق</p>
          <p><b>العام الدراسي:</b> 1447هـ</p>
          <p><b>الهدف:</b>  إبراز جودة المممارسات التعليمية وقياس أثرها على نواتج التعليم, وتقديم نموذج مهني يعكس التميز في التعليم الرقمي..</p>
        </div>
      </section>

      <section className="stats">
        {stats.map(([num, label]) => (
          <div className="stat" key={label}>
            <h2>{num}</h2>
            <p>{label}</p>
          </div>
        ))}
      </section>

      <section className="visionGrid">
        <div className="glass cardLarge">
          <h2>الرؤية</h2>
          <p>
            بناء جيل رقمي مبدع يمتلك مهارات البرمجة والتفكير الحاسوبي،
            من خلال تعليم تقني حديث يواكب التطور العالمي، مع التركيز على
            البرمجة بلغة بايثون وصناعة الحلول التقنية.
          </p>
        </div>

        <div className="glass cardLarge">
          <h2>الرسالة</h2>
          <p>
            تطوير مهارات الطلاب التقنية عبر البرمجة والتطبيق العملي،
            مستفيدًا من التدريب المهني في Meta وأكاديمية طويق، وخبرتي
            كمدرب محترف في تدريب الموهوبين، لبناء بيئة تعليمية محفزة ومتميزة.
          </p>
        </div>
      </section>

      <section className="sectionTitle">
        <span>Evidence Portfolio</span>
        <h2>محاور الشواهد المهنية</h2>
        <p>تنظيم احترافي يعكس العمل، الأثر، والتطوير المستمر.</p>
      </section>

      <section className="cards">
        {sections.map(([title, text]) => (
          <div className="card" key={title}>
            <div className="icon">✦</div>
            <h3>{title}</h3>
            <p>{text}</p>
            <button>عرض الشاهد</button>
          </div>
        ))}
      </section>

      <section className="final glass">
        <h2>خاتمة الملف</h2>
        <p>
          أضع هذا الملف بين يدي إدارة المدرسة توثيقًا لجهودي المهنية والتعليمية،
          وحرصي على تطوير الأداء، وتحسين نواتج التعلم، وتقديم تعليم رقمي
          يواكب طموحات المدرسة ورؤية التحول التقني.
        </p>
      </section>
      <section className="final glass">
  <h2>الأثر التعليمي</h2>
  <p>
    ساهمت الممارسات التعليمية المعتمدة على التقنية والبرمجة في رفع مستوى
    مشاركة الطلاب، وتحسين فهمهم للمفاهيم الرقمية، وتنمية مهارات التفكير
    التحليلي لديهم، مما انعكس بشكل إيجابي على نواتج التعلم.
  </p>
</section>
      <style jsx>{`
        .page {
          min-height: 100vh;
          color: white;
          font-family: Arial, sans-serif;
          padding: 28px;
          background:
            radial-gradient(circle at top left, rgba(251,191,36,.35), transparent 28%),
            radial-gradient(circle at bottom right, rgba(59,130,246,.28), transparent 30%),
            linear-gradient(135deg, #020617, #111827 45%, #78350f);
        }

        .nav {
          max-width: 1180px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 22px;
          border-radius: 24px;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.18);
          backdrop-filter: blur(16px);
        }

        .brand {
          font-size: 20px;
          font-weight: 900;
          color: #fbbf24;
        }

        .navLinks {
          display: flex;
          gap: 22px;
          color: #e5e7eb;
          font-weight: bold;
        }

        .hero {
          max-width: 1050px;
          margin: 70px auto 40px;
          text-align: center;
        }

        .badge {
          display: inline-block;
          background: linear-gradient(90deg, #fbbf24, #f97316);
          color: #111827;
          padding: 12px 26px;
          border-radius: 999px;
          font-weight: 900;
          box-shadow: 0 15px 35px rgba(251,191,36,.25);
        }

        h1 {
          font-size: clamp(42px, 7vw, 78px);
          margin: 28px 0 12px;
          font-weight: 900;
          letter-spacing: -1px;
          background: linear-gradient(90deg, #fff, #fde68a, #fbbf24);
          -webkit-background-clip: text;
          color: transparent;
        }

        .subtitle {
          font-size: 24px;
          color: #d1d5db;
        }

        .glass {
          background: rgba(255,255,255,.11);
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 30px;
          backdrop-filter: blur(18px);
          box-shadow: 0 30px 80px rgba(0,0,0,.28);
        }

        .info {
          max-width: 820px;
          margin: 34px auto 0;
          padding: 26px;
          line-height: 2;
          font-size: 18px;
        }

        .stats {
          max-width: 1050px;
          margin: 35px auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 18px;
        }

        .stat {
          padding: 28px;
          border-radius: 28px;
          text-align: center;
          background: white;
          color: #111827;
          box-shadow: 0 25px 55px rgba(0,0,0,.25);
        }

        .stat h2 {
          font-size: 38px;
          color: #92400e;
          margin: 0;
        }

        .stat p {
          color: #4b5563;
          font-weight: bold;
        }

        .visionGrid {
          max-width: 1050px;
          margin: 55px auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 22px;
        }

        .cardLarge {
          padding: 32px;
        }

        .cardLarge h2,
        .final h2 {
          color: #fbbf24;
          font-size: 32px;
        }

        .cardLarge p,
        .final p {
          line-height: 2.1;
          font-size: 19px;
          color: #f9fafb;
        }

        .sectionTitle {
          text-align: center;
          margin: 70px auto 30px;
        }

        .sectionTitle span {
          color: #fbbf24;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .sectionTitle h2 {
          font-size: 42px;
          margin: 12px 0;
        }

        .sectionTitle p {
          color: #d1d5db;
          font-size: 19px;
        }

        .cards {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .card {
          background: rgba(255,255,255,.96);
          color: #111827;
          border-radius: 30px;
          padding: 30px;
          box-shadow: 0 30px 70px rgba(0,0,0,.28);
          transition: .25s;
        }

        .card:hover {
          transform: translateY(-8px);
        }

        .icon {
          width: 54px;
          height: 54px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          background: #111827;
          color: #fbbf24;
          font-size: 28px;
          margin-bottom: 18px;
        }

        .card h3 {
          color: #92400e;
          font-size: 25px;
          margin: 0 0 12px;
        }

        .card p {
          color: #374151;
          line-height: 1.9;
          font-size: 17px;
        }

        button {
          margin-top: 18px;
          border: 0;
          border-radius: 16px;
          padding: 13px 22px;
          background: linear-gradient(90deg, #111827, #374151);
          color: white;
          font-weight: 900;
          cursor: pointer;
        }

        .final {
          max-width: 900px;
          margin: 65px auto 20px;
          padding: 38px;
          text-align: center;
        }

        @media (max-width: 700px) {
          .navLinks {
            display: none;
          }
          .page {
            padding: 18px;
          }
        }
      `}</style>
    </main>
  );
}