import { useParams } from "react-router-dom";

const content = {
  coe: {
    title: "Computer Engineering \nInformation Technology",
    img: "/computer-science-word-cloud-concept-grey-background-90729606.webp",
    desc: "Our Computer Science program equips students with the skills to develop innovative software solutions and excel in domains like artificial intelligence and cybersecurity.",
  },
  ece: {
    title: "Electronics & Communication \nEngineering",
    img: "/ece-full-form-1.png",
    desc: "In Electronics and Communication Engineering, students delve into the intricacies of electronic circuits and communication systems, preparing them for careers in telecommunications, embedded systems, and IoT.",
  },
  eee: {
    title: "Electrical & Electronics \nEngineering",
    img: "/Electrical.jpg",
    desc: "Our Electrical and Electronics Engineering program focuses on power generation, control systems, and renewable energy, empowering students to contribute to sustainable energy solutions.",
  },
  civil: {
    title: "Civil Engineering",
    img: "/civil-engineer-discussion-with-architecs_43880-43.jpg",
    desc: "Our Civil Engineering curriculum equips students with the knowledge and skills to undertake challenging infrastructure projects, contributing to the development of sustainable and resilient cities.",
  },
  mech: {
    title: "Mechanical Engineering",
    img: "/MS-in-Mechanical-Engineering.jpg",
    desc: "Mechanical Engineering at NIT KKR emphasizes the design and analysis of mechanical systems, nurturing students' expertise in areas such as robotics, automotive engineering, and advanced manufacturing.",
  },
  prod: {
    title: "Production Engineering",
    img: "/production.jpg",
    desc: "In the Production Engineering program, students acquire a blend of mechanical engineering principles and management skills, enabling them to optimize manufacturing processes, enhance productivity, and contribute to the industry's growth.",
  },
};

export default function Branch() {
  const { name } = useParams();
  const data = content[name] || content.coe;

  return (
    <>
      <section className="branch__des">
        <div className="left__side">
          <h1 style={{ whiteSpace: "pre-line" }}>{data.title}</h1>
          <p>{data.desc}</p>
        </div>
        <div className="right__side">
          <img src={data.img} alt="" />
        </div>
      </section>

      <section className="cont notes__pyqs">
        <h3>Notes & PYQs</h3>
        <hr />
        <div className="semesters">
          {["Semester 1", "Semester 2", "Semester 3", "Semester 4"].map(
            (s, i) => (
              <div key={i} className="sem__1">
                <div className="vertical"></div>
                <h5>{s}</h5>
                <ul>
                  <li>
                    <a href="#">PSPS</a>
                  </li>
                  <li>
                    <a href="#">Integral Calculus</a>
                  </li>
                  <li>
                    <a href="#">Physics</a>
                  </li>
                  <li>
                    <a href="#">Chemistry</a>
                  </li>
                  <li>
                    <a href="#">Engineering Practice</a>
                  </li>
                </ul>
              </div>
            )
          )}
        </div>
        <hr />
        <div className="semesters">
          {["Semester 5", "Semester 6", "Semester 7", "Semester 8"].map(
            (s, i) => (
              <div key={i} className="sem__1">
                <div className="vertical"></div>
                <h5>{s}</h5>
                <ul>
                  <li>
                    <a href="#">PSPS</a>
                  </li>
                  <li>
                    <a href="#">Integral Calculus</a>
                  </li>
                  <li>
                    <a href="#">Physics</a>
                  </li>
                  <li>
                    <a href="#">Chemistry</a>
                  </li>
                  <li>
                    <a href="#">Engineering Practice</a>
                  </li>
                </ul>
              </div>
            )
          )}
        </div>
      </section>

      <section className="cont rating">
        <h2>Rate Our Notes</h2>
        <div className="rating__cont">
          <p>How was your experience?</p>
          <div
            className="stars"
            onClick={(e) => {
              if (e.target.tagName === "I") {
                const stars = Array.from(e.currentTarget.querySelectorAll("i"));
                const idx = stars.indexOf(e.target);
                stars.forEach((s, i) =>
                  i <= idx
                    ? s.classList.add("marked")
                    : s.classList.remove("marked")
                );
              }
            }}
          >
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
      </section>
    </>
  );
}
