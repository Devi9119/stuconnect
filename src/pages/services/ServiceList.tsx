import React, { useState, useEffect } from 'react';
import { 
  Grid, Card, CardContent, CardActions, Typography, 
  Button, Box, TextField, MenuItem 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
}

const ServiceList = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch services
    // TODO: Implement API call
  }, []);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h4">Available Services</Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/services/create')}
        >
          Create New Service
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          select
          label="Filter by Category"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="all">All Categories</MenuItem>
          <MenuItem value="tutoring">Tutoring</MenuItem>
          <MenuItem value="programming">Programming</MenuItem>
          <MenuItem value="design">Design</MenuItem>
        </TextField>
      </Box>

      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{service.title}</Typography>
                <Typography color="textSecondary">
                  {service.description}
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                  ${service.price}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Learn More</Button>
                <Button size="small" color="primary">
                  Book Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ServiceList;