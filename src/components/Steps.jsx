import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Swal from 'sweetalert2'
import { addResumeAPI } from "../services/allAPIs";

const steps = [
  'Basic Information',
  'Contact Details',
  'Education',
  'Work Experience',
  'Skills & Certificates',
  'Review & Submit'
];

const Steps = ({ formData, setFormData, setIsFinished }) => {
  const { personalData, education, experience, skills } = formData;
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [inputSkill, setInputSkill] = useState("");
  const suggestions = ['Java', 'DotNet', 'Javascript', 'HTML', 'Docker', 'React', 'Angular'];

  const isStepSkipped = (step) => skipped.has(step);

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleReset = () => setActiveStep(0);

  const handleAddResume = async () => {
    try {
      const result = await addResumeAPI(formData);
      console.log(result);
      Swal.fire({
        title: 'Success',
        text: 'Resume created successfully!',
        icon: 'success',
        confirmButtonText: 'OK'
      });
      setIsFinished(true);
    } catch (err) {
      Swal.fire({
        title: 'Error',
        text: 'Failed to create resume!',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  };

  const addSkill = (skill) => {
    if (!skill.trim()) return;
    if (formData.skills.includes(skill)) {
      Swal.fire({ icon: 'info', text: 'Skill already exists!' });
    } else {
      setFormData((data) => ({ ...data, skills: [...data.skills, skill] }));
      setInputSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({ ...formData, skills: skills.filter((item) => item !== skillToRemove) });
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <div>
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField
                value={personalData.name}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, name: e.target.value } })
                }
                label="Name"
                variant="standard"
              />
              <TextField
                value={personalData.jobTitle}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, jobTitle: e.target.value } })
                }
                label="Job Title"
                variant="standard"
              />
              <TextField
                value={personalData.location}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, location: e.target.value } })
                }
                label="Location"
                variant="standard"
              />
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField
                value={personalData.email}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, email: e.target.value } })
                }
                label="Email"
                variant="standard"
              />
              <TextField
                value={personalData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, phoneNumber: e.target.value } })
                }
                label="Phone Number"
                variant="standard"
              />
              <TextField
                value={personalData.github}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, github: e.target.value } })
                }
                label="GitHub Profile Link"
                variant="standard"
              />
              <TextField
                value={personalData.linkedIn}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, linkedIn: e.target.value } })
                }
                label="LinkedIn Profile Link"
                variant="standard"
              />
              <TextField
                value={personalData.portfolio}
                onChange={(e) =>
                  setFormData({ ...formData, personalData: { ...personalData, portfolio: e.target.value } })
                }
                label="Portfolio Link"
                variant="standard"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Educational Details</h3>
            <div className="d-flex row p-3">
              <TextField
                value={education.course}
                onChange={(e) =>
                  setFormData({ ...formData, education: { ...education, course: e.target.value } })
                }
                label="Course"
                variant="standard"
              />
              <TextField
                value={education.college}
                onChange={(e) =>
                  setFormData({ ...formData, education: { ...education, college: e.target.value } })
                }
                label="College"
                variant="standard"
              />
              <TextField
                value={education.university}
                onChange={(e) =>
                  setFormData({ ...formData, education: { ...education, university: e.target.value } })
                }
                label="University"
                variant="standard"
              />
              <TextField
                value={education.year}
                onChange={(e) =>
                  setFormData({ ...formData, education: { ...education, year: e.target.value } })
                }
                label="Year of Passout"
                variant="standard"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
              <TextField
                value={experience.jobRole}
                onChange={(e) =>
                  setFormData({ ...formData, experience: { ...experience, jobRole: e.target.value } })
                }
                label="Job Role / Internship"
                variant="standard"
              />
              <TextField
                value={experience.company}
                onChange={(e) =>
                  setFormData({ ...formData, experience: { ...experience, company: e.target.value } })
                }
                label="Company"
                variant="standard"
              />
              <TextField
                value={experience.location}
                onChange={(e) =>
                  setFormData({ ...formData, experience: { ...experience, location: e.target.value } })
                }
                label="Location"
                variant="standard"
              />
              <TextField
                value={experience.duration}
                onChange={(e) =>
                  setFormData({ ...formData, experience: { ...experience, duration: e.target.value } })
                }
                label="Duration"
                variant="standard"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h3>Skills</h3>
            <Box sx={{ width: '100%' }}>
              <Stack spacing={2}>
                <TextField
                  value={inputSkill}
                  onChange={(e) => setInputSkill(e.target.value)}
                  label="Add Skill"
                  variant="standard"
                />
                <Button onClick={() => addSkill(inputSkill)} variant="contained">
                  Add
                </Button>
              </Stack>
              <div className="mt-3">
                <h6>Suggestions:</h6>
                {suggestions.map((item, idx) => (
                  <Button key={idx} onClick={() => addSkill(item)} variant="outlined" size="small" className="m-1">
                    {item}
                  </Button>
                ))}
              </div>
              <div className="mt-3">
                <h6>Added Skills:</h6>
                {skills.length > 0 &&
                  skills.map((item, index) => (
                    <span key={index} className="btn btn-success m-1">
                      {item}
                      <button className="btn btn-sm btn-danger ms-2" onClick={() => handleRemoveSkill(item)}>
                        X
                      </button>
                    </span>
                  ))}
              </div>
            </Box>
          </div>
        );

      case 5:
        return (
          <div>
            <h3>Professional Summary</h3>
            <div className="d-flex row p-3">
              <TextField
                value={formData?.summary || ""}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                label="Professional Summary"
                multiline
                rows={4}
                placeholder="Eg: I am a passionate Full Stack Developer...."
                variant="standard"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>All steps completed - you&apos;re finished</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Box>{renderStepContent(activeStep)}</Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {activeStep === steps.length - 1 ? (
                <Button variant="contained" onClick={handleAddResume}>
                  Finish
                </Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              )}
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
};

export default Steps;
