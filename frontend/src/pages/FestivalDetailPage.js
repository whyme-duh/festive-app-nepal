
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
    Container, Typography, Box, Button, Paper, Chip, Card, Tab 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EventIcon from '@mui/icons-material/Event';
import parse from 'html-react-parser';

function FestivalDetailPage() {
    const { id } = useParams();
    const [festival, setFestival] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // New State: To track which Tab is active (0 = Overview, 1 = Day 1, etc.)
    const [currentTab, setCurrentTab] = useState(0);

    useEffect(() => {
        const fetchFestival = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/festivals/${id}/`);
                setFestival(response.data);
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFestival();
    }, [id]);

    const handleTabChange = (event, newValue) => {
        setCurrentTab(newValue);
    };

    if (loading) return <Typography sx={{ p: 5 }}>Loading...</Typography>;
    if (!festival) return <Typography sx={{ p: 5 }}>Not found.</Typography>;

    return (
        <Container maxWidth="md" sx={{ pb: 10 }}>
            

            <Paper elevation={0} sx={{ mb: 4, bgcolor: 'transparent' }}>
                <Typography variant="h3" component="h1" fontWeight="bold" sx={{ mt: 2 }}>
                    {festival.name}
                </Typography>
                {festival.start_date && (
                    <Chip icon={<EventIcon />} label={festival.start_date} color="primary" variant="outlined" sx={{ mt: 1 }} />
                )}
            </Paper>

            <Box>
                <Typography >{parse(`${festival.description}`)}</Typography>
                <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>Main Rituals</Typography>
                
            </Box>

            {festival.days && festival.days.map((day) => (
                <Box sx={{ animation: 'fadeIn 0.5s' }} component={Link} to={`/festivals/${festival.id}/days/${day.id}`}>
                    <Typography variant="h4" gutterBottom color="primary">
                        {day.day_number}
                    </Typography>
                </Box>
            ))}
            
           
            {festival.days && festival.days.map((day, index) => (
                <Card>
                    <Tab key={day.id} label={day.day_number || `Day ${index + 1}`} />
                </Card>
            ))}

        </Container>
    );
}

export default FestivalDetailPage;