export default function Home() {
  return (
    <div className="container">
      <h3>Salom, men frontend dasturchiman</h3>

      <h1>Zamonaviy web ilovalar yarataman</h1>

      <p>
        React, JavaScript va TypeScript yordamida tez, chiroyli va user-friendly
        UI lar ishlab chiqaman.
      </p>

      <div className="buttons">
        <button>Loyihalarni ko'rish</button>
        <button className="outline">Bog'lanish</button>
      </div>

      <div className="stats">
        <div>
          24+ <span>Loyihalar</span>
        </div>
        <div>
          3 yil <span>Tajriba</span>
        </div>
        <div>
          18 <span>Mijoz</span>
        </div>
        <div>
          4.9 <span>Reyting</span>
        </div>
      </div>

      <div className="skills">
        <h2>Ko'nikmalar</h2>

        <p>React.js</p>
        <div className="bar"><div style={{ width: "92%" }}></div></div>

        <p>JavaScript</p>
        <div className="bar"><div style={{ width: "88%" }}></div></div>

        <p>TypeScript</p>
        <div className="bar"><div style={{ width: "75%" }}></div></div>

        <p>Redux Toolkit</p>
        <div className="bar"><div style={{ width: "80%" }}></div></div>

        <p>CSS / Tailwind</p>
        <div className="bar"><div style={{ width: "95%" }}></div></div>

        <p>Node.js</p>
        <div className="bar"><div style={{ width: "65%" }}></div></div>
      </div>
    </div>
  );
}