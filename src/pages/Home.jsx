
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIssues, addIssue, deleteIssue } from '../api/mockApi';
import { 
  Container, 
  Typography, 
  Button, 
  TextField, 
  List, 
  ListItem, 
  ListItemText, 
  Paper, 
  IconButton, 
  Box, 
  Card, 
  CardContent, 
  CardActions, 
  Chip 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { motion } from 'framer-motion';

const Home = () => {
  const [issues, setIssues] = useState([]);
  const [newIssueTitle, setNewIssueTitle] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getIssues().then(setIssues);
  }, []);

  const handleAddIssue = () => {
    if (!newIssueTitle.trim()) return;
    addIssue(newIssueTitle).then((newIssue) => {
      setIssues([newIssue, ...issues]);
      setNewIssueTitle('');
    });
  };

  const handleDeleteIssue = (e, id) => {
    e.stopPropagation();
    deleteIssue(id).then(() => {
      setIssues(issues.filter((issue) => issue.id !== id));
    });
  };

  const handleNavigate = (id) => {
      navigate(`/issue/${id}`);
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold', color: 'primary.main' }}>
          Issue Tracker
        </Typography>
        
        <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Create a New Issue
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="New Issue Title"
              fullWidth
              value={newIssueTitle}
              onChange={(e) => setNewIssueTitle(e.target.value)}
              variant="outlined"
            />
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleAddIssue} 
              startIcon={<AddCircleOutlineIcon />}
              sx={{ flexShrink: 0, px: 3, py: 1.5 }}
            >
              Create
            </Button>
          </Box>
        </Paper>

        <List>
          {issues.map((issue) => (
            <motion.div key={issue.id} variants={itemVariants} initial="hidden" animate="visible">
              <Card 
                sx={{ 
                  mb: 2, 
                  borderRadius: 2, 
                  cursor: 'pointer', 
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                  }
                }}
                onClick={() => handleNavigate(issue.id)}
              >
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" component="div" sx={{ fontWeight: 'medium' }}>
                    {issue.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip 
                      label={issue.status}
                      color={issue.status === 'open' ? 'success' : 'error'}
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                    <IconButton 
                      edge="end" 
                      aria-label="delete" 
                      onClick={(e) => handleDeleteIssue(e, issue.id)}
                      sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </List>
      </Box>
    </Container>
  );
};

export default Home;
