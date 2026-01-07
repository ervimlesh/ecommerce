import { IoMdArrowDropdown } from "react-icons/io";
import React, { useState } from "react";

const PortFollio = () => {
  const [activeTab, setActiveTab] = useState("soft"); // default tab

  return (
    <>
      <div className="portFoll">
        <div className="foll">
          <div className="foling">
            {" "}
            <div className="non">
              <h4>ABHISHEK</h4>
            </div>
            <div className="dropdown">
              <a href="#" className="none">
                Home
              </a>
              <a href="#" className="none">
                About
              </a>
              <a href="#" className="none">
                Skills
              </a>
              <a href="#" className="none">
                Github
              </a>
              <a href="#" className="none">
                Projects
              </a>
              <a href="#" className="none">
                Contact
              </a>
              <a href="#" className="none">
                Resume
              </a>
            </div>
          </div>

          <div className="developer">
            {" "}
            <div className="backend">
              <div className=""></div>{" "}
            </div>
            <div className="java">Java Backend Developer</div>
            <div className="intro">
              {" "}
              <h1>
                Hi, I'm <a className="name">Abhishek Kumar</a> From India
              </h1>
              <button className="bt">Hire Me</button>
            </div>
          </div>
        </div>
      </div>
      <div className="devi">
        <div className="deva">
          {/* <div className="back">
            <div className="company">
              {" "}
              <img src="abhi.png" alt="" />
            </div>

            <div className="comp">
              {" "}
              <div>
                <h1>About Me</h1>
              </div>
              <p>
                Aspiring Java Backend Developer with more than 1000 hours of
                deliberate practice, Contributed to multiple groups and solo
                projects and can write clean and optimized code. To secure a
                responsible career opportunity to fully utilize the training and
                skills. While makin g a significant contribution to the company.
              </p>{" "}
            </div>
          </div> */}
           <div className="about-container">
        {/* Image Section */}
        <div className="image-section">
          <div className="profile-picture">
            <img src="../public/slider/bow.png" alt="Profile Picture" />
          </div>
        </div>

        {/* Content Section */}
        <div className="content-section">
          <h1>About Me</h1>
          <p>
         My name is Abhishek.
I am from a small village and currently studying in 10th grade.
I recently started learning coding because I want to build my career in web development and software development.

Right now, I don’t have much experience,
but I have a strong passion for learning and a desire to work hard.
My brother is a software developer, and he is my biggest inspiration.

I truly believe that one day, with my dedication and effort,
I will build my identity as a successful developer.
          </p>

          {/* Tabs */}
          <div className="tabs">
            <span
              className={`tab-button ${activeTab === "soft" ? "active" : ""}`}
              onClick={() => setActiveTab("soft")}
            >
              Soft Skills
            </span>
            <span
              className={`tab-button ${activeTab === "edu" ? "active" : ""}`}
              onClick={() => setActiveTab("edu")}
            >
              Education
            </span>
          </div>

          {/* Tab Content */}
          {activeTab === "soft" ? (
            <ul className="skills-list">
              <li>Proactive</li>
              <li>Problem Solving</li>
              <li>Time Management</li>
              <li>Communication Skills</li>
              <li>Remote Work and Collaboration</li>
            </ul>
          ) : (
            <div className="education-section" >
              {/* abhi khali chhoda hai, baad me fill kar lena */}

             <div className="edu-item"></div>
             <p>high school</p>
              <p></p>
              <p style={{ color: "white" }}>
              
              </p>
            </div>
          )}
        </div>
      </div>
          <div>
         
          </div>
          /
          <div className="justi">
            <div className="project">
              <img src="../public/mobail/java.png" alt="Project 1" />
              <p>Java</p>
            </div>
            <div className="project">
              <img src="../public/mobail/hibernate.png" alt="Project 2" />
              <p>Hibernate</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>
          </div>
          <div className="justi justi1">
            <div className="project">
              <img src="../public/mobail/java.png" alt="Project 1" />
              <p>Java</p>
            </div>
            <div className="project">
              <img src="../public/mobail/hibernate.png" alt="Project 2" />
              <p>Hibernate</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>

            <div className="project">
              <img src="../public/mobail/js.png" alt="Project 3" />
              <p>JavaScript</p>
            </div>
            <div className="gataka">
              <div className="calendar">
                <p>GitHub Calendar</p>
              </div>
              <div className="github">
                <img src="../public/mobail/stats.png" alt="" />
              </div>{" "}
              <div> </div>
            </div>
          </div>
          <div class="ca">
            <img src="../public/mobail/abhishekkumar.png" alt="Project 3" />
            <div class="ca-content">
              <h2>Online Cab Booking Application</h2>
              <p>
                A Backend project providing Rest Api for Online Cab Booking
                Application. The Api can perform all the crud operation with
                customer validation on every step.
              </p>
              <p class="tech">
                <b>Tech Stack :</b> java | SpringBoot | Spring-Data-Jpa | MySQL
                | Swagger
              </p>
              <div class="butt">
                <a href="#">Github</a>
                <a href="#">Live</a>
              </div>
            </div>
          </div>
          <div class="ca">
            <img src="../public/mobail/abhishekk.png" alt="Project 3" />
            <div class="ca-content">
              <h2>Online Cab Booking Application</h2>
              <p>
                A Backend project providing Rest Api for Online Cab Booking
                Application. The Api can perform all the crud operation with
                customer validation on every step.
              </p>
              <p class="tech">
                <b>Tech Stack :</b> java | SpringBoot | Spring-Data-Jpa | MySQL
                | Swagger
              </p>
              <div class="butt">
                <a href="#">Github</a>
                <a href="#">Live</a>
              </div>
            </div>
          </div>
          <div class="ca">
            <img src="../public/mobail/abhishekkumar1.png" alt="Project 3" />
            <div class="ca-content">
              <h2>Online Cab Booking Application</h2>
              <p>
                A Backend project providing Rest Api for Online Cab Booking
                Application. The Api can perform all the crud operation with
                customer validation on every step.
              </p>
              <p class="tech">
                <b>Tech Stack :</b> java | SpringBoot | Spring-Data-Jpa | MySQL
                | Swagger
              </p>
              <div class="butt">
                <a href="#">Github</a>
                <a href="#">Live</a>
              </div>
            </div>
          </div>
          <div class="ca">
            <img src="../public/mobail/abhishekkumar2.png" alt="Project 3" />
            <div class="ca-content">
              <h2>Online Cab Booking Application</h2>
              <p>
                A Backend project providing Rest Api for Online Cab Booking
                Application. The Api can perform all the crud operation with
                customer validation on every step.
              </p>
              <p class="tech">
                <b>Tech Stack :</b> java | SpringBoot | Spring-Data-Jpa | MySQL
                | Swagger
              </p>
              <div class="butt">
                <a href="#">Github</a>
                <a href="#">Live</a>
              </div>
            </div>
          </div>
          {/* .......input..start.. */}
          <div className="custom">
            <div className="alt">
              {" "}
              <img src="../public/slider/image.png" alt="kjfidjfij" />
            </div>

            {/* .....1div..... */}
            <div className="customer">
              <div className="contact">
                <a>Contact ME</a>
              </div>
              <div className="nk">
                <a>abhikumar86064@gmail.com</a>
              </div>
            </div>
            {/* .....2div,........ */}
            <div className="cust">
              <input className="cust-input in" placeholder="Your Name" />
              <div className="email">
                {" "}
                <input className="cust-input " placeholder="Your Email" />
              </div>
              <div className="email ">
                {" "}
                <input
                  className="cust-input mail "
                  placeholder="Your Message "
                />
              </div>
              <div className="subbmit">
                <button>submit</button>
              </div>
            </div>
          </div>
          {/* .......input..stop.. */}
        </div>
      </div>

      {/* .................. */}

     
    </>
  );
};

export default PortFollio;
