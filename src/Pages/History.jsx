import React, { useEffect, useState } from 'react'
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { Link, Divider } from '@mui/material';
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import { FaTrash } from "react-icons/fa";
import { getHistoryAPI } from '../services/allAPIs';
import { deleteHistoryAPI } from '../services/allAPIs';


const History = () => {
  const [history, setHistory] = useState([])

  const getHistory = async () => {
    const result = await getHistoryAPI();
    console.log(result);
    setHistory(result.data)
  };
  console.log(history);

  const deleteHistory = async (id) => {
    try {
      const result = await deleteHistoryAPI(id);
      console.log(result);
      getHistory(); 
    } catch (err) {
      console.log(err);
    }
  };


  useEffect(() => {
    getHistory();
  }, []);

  return (
    <div>
      <Typography variant="h4" align="center" my={3}>
        Resume Download History
      </Typography>

      <Stack direction={"row"}>
        {history.length > 0 ? (
          history.map((item) => (
            <Paper
              elevation={7}
              className='text-center'
              sx={{ width: 400, p: 5, m: 3 }}>
              <Typography align='center' color='red'
                className="text-end" onClick={() => deleteHistory(item?.id)}>
                <FaTrash />
              </Typography>
              <Typography variant="h4" align='center' component='h2'>
                {item?.personalData?.jobRole}
              </Typography>
              <Typography variant="subtitle1" align='center' color="skyblue">
                {item?.experience?.jobRole}
              </Typography>
              <Typography variant="body1" align='center'>
                {item?.personalData?.email} |  {item?.personalData?.phoneNumber} |  {item?.personalData?.location}
              </Typography>
              <Typography variant="body2" align='center' mb={3}>
                <Link href="#">Github</Link>&nbsp;|&nbsp;
                <Link href="#">LinkedIn</Link>&nbsp;|&nbsp;
                <Link href="#">Portfolio</Link>
              </Typography>

              {/* Summary */}
              <Divider className='mt-4'>Summary</Divider>
              <Typography mb={3} align='center'>
                I'm a passionate Full Stack Developer...
              </Typography>

              {/* Education */}
              <Divider className='mt-4'>Education</Divider>
              <Typography variant='h6' align='center'>
                Course
              </Typography>
              <Typography align='center'>College | University</Typography>

              {/* Professional Experience */}
              <Divider className='mt-4'>Professional Experience</Divider>
              <Typography variant='h6' align='center'>
                Job
              </Typography>
              <Typography align='center'>Company | Location | Duration</Typography>

              {/* Skills */}
              <Divider className='mt-4'>Skills</Divider>
              <Stack direction="row" spacing={2} justifyContent="center">
                <Button variant='contained'>React</Button>
                <Button variant='contained'>React</Button>
                <Button variant='contained'>React</Button>
                <Button variant='contained'>React</Button>
              </Stack>
            </Paper>

          ))
        ) : (
          <p>No History.....</p>
        )
        }
      </Stack>
    </div>
  )
}

export default History