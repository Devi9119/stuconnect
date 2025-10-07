import React from 'react';
import { Paper, Typography, Box, Container } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.username || 'User'}!
        </Typography>
        <Grid container spacing={3}>
            <Grid item component="div" xs={12} sm={6} md={4}>
            <Paper
              elevation={2}
              sx={{
              p: 3,
              textAlign: 'center',
              minHeight: 150,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              }}
            >
              <Typography variant="h6">Active Services</Typography>
              <Typography variant="h3">5</Typography>
            </Paper>
            </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                textAlign: 'center',
                minHeight: 150,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h6">Messages</Typography>
              <Typography variant="h3">3</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                textAlign: 'center',
                minHeight: 150,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h6">Rating</Typography>
              <Typography variant="h3">4.5</Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Dashboard;
