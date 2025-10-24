import React, { useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdFileDownload } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link, Divider } from '@mui/material';
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addResumeHistoryAPI } from '../services/allAPIs';

const Preview = ({ formData }) => {
  const { personalData, education, experience, skills, summary } = formData;
  const [resumeId, setResumeId] = useState("");
  const [downloadStatus, setDownloadStatus] = useState(false);
  const [updateData, setUpdateData] = useState({
    personalData: {},
    education: {},
    experience: {},
    skills: [],
    summary: ""
  });

  // 🔧 handle update from Edit component
  const handleUpdateData = (updatedData) => {
    setUpdateData(updatedData);
  };

  // 🧾 Download as PDF + save history
  const downloadPDF = async () => {
    const input = document.getElementById("result");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("resume.pdf");

    try {
      const result = await addResumeHistoryAPI(formData);
      console.log(result);
      setResumeId(result.data.id);
      setDownloadStatus(true);
    } catch (err) {
      console.log(err);
    }
  };

  // 👇 Select data source (updated or original)
  const displayData = updateData.personalData?.name ? updateData : formData;

  return (
    <div>
      {/* Top Buttons */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ justifyContent: "flex-end", alignItems: "center" }}
      >
        <Button onClick={downloadPDF}>
          <MdFileDownload className='fs-3' />
        </Button>

        {downloadStatus && (
          <>
            <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
            <Link href={'/history'}>
              <Button>
                <FaHistory className='fs-3' />
              </Button>
            </Link>
          </>
        )}
      </Stack>

      {/* Resume Preview */}
      <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': { m: 1, width: 700, mt: 5, p: 5, borderRadius: 2 }
      }}>
        <Paper elevation={3} className='text-center' id="result">

          {/* Personal Info */}
          <Typography variant="h4">
            {displayData.personalData?.name}
          </Typography>
          <Typography variant="subtitle1" color="skyblue">
            {displayData.personalData?.jobTitle}
          </Typography>
          <Typography>
            {displayData.personalData?.email} | {displayData.personalData?.phoneNumber} | {displayData.personalData?.location}
          </Typography>
          <Typography variant="body2" mb={3}>
            <Link href={displayData.personalData?.github}>Github</Link> |{" "}
            <Link href={displayData.personalData?.linkedIn}>LinkedIn</Link> |{" "}
            <Link href={displayData.personalData?.portfolio}>Portfolio</Link>
          </Typography>

          {/* Summary */}
          <Divider className='mt-4'>Summary</Divider>
          <Typography mb={3}>{displayData.summary}</Typography>

          {/* Education */}
          <Divider className='mt-4'>Education</Divider>
          <Typography variant='h6'>{displayData.education?.course}</Typography>
          <Typography>
            {displayData.education?.college} | {displayData.education?.university} | {displayData.education?.year}
          </Typography>

          {/* Experience */}
          <Divider className='mt-4'>Professional Experience</Divider>
          <Typography variant='h6'>{displayData.experience?.jobRole}</Typography>
          <Typography>
            {displayData.experience?.company} | {displayData.experience?.location} | {displayData.experience?.duration}
          </Typography>

          {/* Skills */}
          <Divider className='mt-4'>Skills</Divider>
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ flexWrap: 'wrap' }}
          >
            {displayData.skills?.length > 0 &&
              displayData.skills.map((item, index) => (
                <span key={index} className='btn btn-primary m-2'>
                  {item}
                </span>
              ))
            }
          </Stack>
        </Paper>
      </Box>
    </div>
  );
};

export default Preview;
