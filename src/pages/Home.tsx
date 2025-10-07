import React from 'react';
import { Typography, Box, Container, Grid, Paper } from '@mui/material';

const Home = () => {
  return (
    <Container>
      <Box sx={{ mt: 8, mb: 4, textAlign: 'center' }}>
        <Typography variant="h2" gutterBottom>
          Welcome to StuConnect
        </Typography>
        <Typography variant="h5" color="textSecondary" paragraph>
          Connect with skilled students and professionals
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Find Services
            </Typography>
            <Typography>
              Browse through various academic and professional services
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Connect
            </Typography>
            <Typography>
              Message and collaborate with other students
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Learn
            </Typography>
            <Typography>
              Share knowledge and grow together
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Home;