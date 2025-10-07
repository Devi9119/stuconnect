import React, { useState, useEffect } from 'react';
import { 
  Paper, TextField, Button, Typography, Box, 
  Avatar, Grid, Rating 
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    bio: '',
    skills: '',
    rating: 0,
    reviews: [],
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Fetch user profile
    // TODO: Implement API call
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement profile update API call
    setIsEditing(false);
  };

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" alignItems="center" gap={3}>
          <Avatar 
            sx={{ width: 100, height: 100 }}
            src={user?.profilePicture}
          />
          <Box>
            <Typography variant="h4">{user?.username}</Typography>
            <Rating value={profile.rating} readOnly />
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography variant="h6">Profile Information</Typography>
              <Button 
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit'}
              </Button>
            </Box>
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Username"
                value={profile.username}
                margin="normal"
                disabled={!isEditing}
              />
              <TextField
                fullWidth
                label="Email"
                value={profile.email}
                margin="normal"
                disabled={!isEditing}
              />
              <TextField
                fullWidth
                label="Bio"
                value={profile.bio}
                margin="normal"
                multiline
                rows={4}
                disabled={!isEditing}
              />
              <TextField
                fullWidth
                label="Skills"
                value={profile.skills}
                margin="normal"
                disabled={!isEditing}
              />
              {isEditing && (
                <Button 
                  type="submit" 
                  variant="contained" 
                  sx={{ mt: 2 }}
                >
                  Save Changes
                </Button>
              )}
            </form>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Statistics
            </Typography>
            <Typography>Services Completed: 15</Typography>
            <Typography>Average Rating: 4.5</Typography>
            <Typography>Member Since: Jan 2024</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;