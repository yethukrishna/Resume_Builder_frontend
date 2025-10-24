import React from 'react';
import './ResumeGenerator.css';
import { FaFile, FaCloudDownloadAlt } from 'react-icons/fa';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

const ResumeGenerator = () => {
  const navigate = useNavigate();

  // Navigate to /form when the button is clicked
  const handleStart = () => {
    navigate('/form');
  };

  return (
    <div className="row justify-content-around mt-5">
      <h3 className="text-center">Create a job-winning Resume in minutes</h3>

      <div className="col-4 border shadow p-5 text-center">
        <h2><FaFile /></h2>
        <h3>Add Your Information</h3>
        <p>Add pre-written</p>
        <h5>Step-1</h5>
      </div>

      <div className="col-4 border shadow p-5 text-center">
        <h2><FaCloudDownloadAlt /></h2>
        <h3>Download your Resume</h3>
        <p>Download and start applying</p>
        <h5>Step-2</h5>
      </div>

      <div className="text-center mt-4">
        <Button
          sx={{
            backgroundColor: 'green',
            '&:hover': { backgroundColor: '#056608' }
          }}
          variant="contained"
          onClick={handleStart}
        >
          Let's Start
        </Button>
      </div>
    </div>
  );
};

export default ResumeGenerator;
