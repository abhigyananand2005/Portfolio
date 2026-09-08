const capabilities = [
  {
    number: "01",
    title: "Backend Systems",
    text: "REST APIs, server-side application logic, databases, authentication flows, and integrations using Node.js, Express, and MongoDB.",
  },
  {
    number: "02",
    title: "Data & Analytics",
    text: "Turning structured datasets into useful insights using SQL, Excel, Power BI, KPIs, dashboards, and analytical workflows.",
  },
  {
    number: "03",
    title: "C++ & Problem Solving",
    text: "Applying data structures, algorithms, object-oriented programming, and strong CS fundamentals to structured problem solving.",
  },
  {
    number: "04",
    title: "IoT & Embedded Systems",
    text: "Building sensor-driven prototypes using Arduino, microcontrollers, GPS, GSM, and hardware-software integration.",
  },
];

function Capabilities() {
  return (
    <section className="section capabilities-section">
      <div className="container">
        <p className="section-label">What I Build</p>

        <h2 className="section-title">
          From software logic to real-world systems.
        </h2>

        <div className="capabilities-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <span>{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Capabilities;
