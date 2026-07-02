import "./me.css";
import { useState } from "react";
import Avatar from "../../assets/images/avatar.jpg";

const Me = () => {
  const [lang, setLang] = useState("en");

  const handleDownloadPDF = () => {
    const file =
      lang === "en"
        ? "/cv-en.pdf"
        : "/cv-vi.pdf";

    window.open(file, "_blank");
  };

  return (
    <div className="cv-page">
      {/* LANGUAGE SWITCH */}
      <div className="cv-language-switch">
        <button
          className={lang === "en" ? "active" : ""}
          onClick={() => setLang("en")}
        >
          English
        </button>

        <button
          className={lang === "vi" ? "active" : ""}
          onClick={() => setLang("vi")}
        >
          Tiếng Việt
        </button>
      </div>

      {/* ================= ENGLISH ================= */}
      {lang === "en" && (
        <>
          <div className="cv-profile-card">
            <img
              className="cv-avatar"
              src={Avatar}
              alt="avatar"
            />

            <h1>Nhan Nguyen Le Trong</h1>
            <h2>Frontend Developer</h2>

            <p className="cv-intro">
              I am an Information Technology student with
              a strong passion for building modern and
              user-friendly web applications. My focus is
              Frontend Development, where I enjoy
              transforming ideas into responsive and
              engaging digital experiences.
            </p>
          </div>

          {/* EDUCATION */}
          <div className="cv-section">
            <h3>Education</h3>

            <p className="edu-school">
              <strong>
                University of Information Technology
                - VNU HCM
              </strong>
            </p>

            <p className="edu-major">
              Major: Information Technology
            </p>
          </div>

          {/* SKILLS */}
          <div className="cv-section">
            <h3>Skills</h3>

            <div className="cv-skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>ReactJS</span>
              <span>NodeJS</span>
              <span>ExpressJS</span>
              <span>MySQL</span>
              <span>Git & GitHub</span>
              <span>Responsive Design</span>
            </div>
          </div>

          {/* PROJECTS */}
          <div className="cv-section">
            <h3>Projects</h3>

            <div className="cv-project">
              <h4>Netflix Clone Website</h4>

              <p>
                Built a movie streaming web app using
                ReactJS, NodeJS, Express and MySQL.
              </p>

              <p className="project-meta">
                Time completed: May 2026
              </p>

              <p className="project-meta">
                Source code:
                <a
                  href="https://github.com/Nhan20521698/Movie_app"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repository
                </a>
              </p>

              <p className="project-meta">
                Demo:
                <a href="#">
                  Coming soon
                </a>
              </p>
            </div>

            <div className="cv-project">
              <h4>E-commerce Website</h4>

              <p>
                Developed a shopping website with
                product listing, cart management and
                user authentication.
              </p>

              <p className="project-meta">
                Time completed: Coming soon
              </p>
            </div>
          </div>

          {/* CONTACT */}
          <div className="cv-section">
            <h3>Contact</h3>

            <p className="cv-contact-item">
              Email:
              <a href="mailto:anh2kuco@gmail.com">
                {" "}anh2kuco@gmail.com
              </a>
            </p>

            <p className="cv-contact-item">
              GitHub:
              <a
                href="https://github.com/Nhan20521698"
                target="_blank"
                rel="noreferrer"
              >
                {" "}github.com/Nhan20521698
              </a>
            </p>

            <p className="cv-contact-item">
              Phone: 0375421475
            </p>
          </div>
        </>
      )}

      {/* ================= VIETNAMESE ================= */}
      {lang === "vi" && (
        <>
          <div className="cv-profile-card">
            <img
              className="cv-avatar"
              src={Avatar}
              alt="avatar"
            />

            <h1>Nguyễn Lê Trọng Nhân</h1>
            <h2>Lập trình viên Frontend</h2>

            <p className="cv-intro">
              Tôi là sinh viên ngành Công nghệ Thông tin
              với niềm đam mê xây dựng các ứng dụng web
              hiện đại và thân thiện với người dùng.
            </p>
          </div>

          {/* EDUCATION */}
          <div className="cv-section">
            <h3>Học vấn</h3>

            <p className="edu-school">
              <strong>
                Đại học Công nghệ Thông tin
                - ĐHQG TP.HCM
              </strong>
            </p>

            <p className="edu-major">
              Chuyên ngành: Công nghệ Thông tin
            </p>
          </div>

          {/* SKILLS */}
          <div className="cv-section">
            <h3>Kỹ năng</h3>

            <div className="cv-skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>ReactJS</span>
              <span>NodeJS</span>
              <span>ExpressJS</span>
              <span>MySQL</span>
              <span>Git & GitHub</span>
              <span>Responsive Design</span>
            </div>
          </div>

          {/* PROJECTS */}
          <div className="cv-section">
            <h3>Dự án</h3>

            <div className="cv-project">
              <h4>Website Netflix Clone</h4>

              <p>
                Xây dựng website xem phim bằng
                ReactJS, NodeJS, Express, MySQL.
              </p>

              <p className="project-meta">
                Thời gian hoàn thành: 05/2026
              </p>

              <p className="project-meta">
                Mã nguồn:
                <a
                  href="https://github.com/Nhan20521698/Movie_app"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repository
                </a>
              </p>

              <p className="project-meta">
                Demo:
                <a href="#">
                  Sắp cập nhật
                </a>
              </p>
            </div>
          </div>

          {/* CONTACT */}
          <div className="cv-section">
            <h3>Liên hệ</h3>

            <p className="cv-contact-item">
              Email:
              <a href="mailto:anh2kuco@gmail.com">
                {" "}anh2kuco@gmail.com
              </a>
            </p>

            <p className="cv-contact-item">
              GitHub:
              <a
                href="https://github.com/Nhan20521698"
                target="_blank"
                rel="noreferrer"
              >
                {" "}github.com/Nhan20521698
              </a>
            </p>

            <p className="cv-contact-item">
              SĐT: 0375421475
            </p>
          </div>
        </>
      )}

      {/* DOWNLOAD */}
      <div className="cv-download-wrapper">
        <button
          className="cv-download-btn"
          onClick={handleDownloadPDF}
        >
          {lang === "en"
            ? "Download CV PDF"
            : "Tải CV PDF"}
        </button>
      </div>
    </div>
  );
};

export default Me;