import React from 'react';
import './Landing.css';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="bg1">
        <div className="row">
          <div className="col-4"></div>
          <div className="col-4 box py-4 rounded text-center mt-5 text-white">
            <h3>Designed to get Hired</h3>
            <h4>Your skill, your story, your next job - all in one</h4>
            <Link to={'/resumeGenerator'}>
              <Button
                sx={{ backgroundColor: 'blue' }}
                className="text-white"
                variant="contained"
              >
                Make Your Resume
              </Button>
            </Link>
          </div>
          <div className="col-4"></div>
        </div>
      </section>

      {/* Tools Section */}
      <section>
        <h3>Tools</h3>
        <br />
        <div className="row">
          <div className="col-6">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>

            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>

            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>

            <h4>Applications</h4>
            <p>
              Effortlessly manage and track your job applications in an organized manner.
            </p>
          </div>
          <div id="resume-img" className="col-6 text-center">
            <img
              src="https://staticlearn.shine.com/l/m/images/blog/mobile/resume%20format.webp"
              alt="resume"
              width="500px"
              height="500px"
            />
          </div>
        </div>
      </section>

      {/* Background Section */}
      <section id="bg2"></section>

      {/* Trusted Section */}
      <section>
        <h3>Trusted by professionals worldwide.</h3>
        <br />
        <div className="row">
          <div className="col-6">
            <p>
              At LiveCareer, we don't just help you create résumés — we help you land the
              job. Whether you're a seasoned professional or just starting out, our tools
              are designed to get results.
            </p>
            <p>
              In fact, users who used LiveCareer reported getting hired an average of 48
              days faster.
            </p>
            <p>
              Join thousands of job-seekers who've fast-tracked their careers with a
              résumé that truly stands out.
            </p>
          </div>

          {/* Passport-size Photos Grid */}
          <div className="col-6">
            <div className="row text-center">
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
            </div>

            <div className="row text-center mt-3">
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://t4.ftcdn.net/jpg/07/57/61/23/360_F_757612374_09Q9dyxOKbynCiT3hMUyk3iEuoR1RgJy.jpg"
                  alt="profile"
                  className="passport-photo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
