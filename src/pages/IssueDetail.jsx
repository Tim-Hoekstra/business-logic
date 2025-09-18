
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getIssue, addComment, updateIssueStatus } from '../api/mockApi';
import { 
  Container, 
  Typography, 
  Button, 
  TextField, 
  List, 
  ListItem, 
  ListItemText, 
  Paper, 
  Divider, 
  Box, 
  Chip, 
  Card, 
  CardContent 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { motion } from 'framer-motion';

const IssueDetail = () => {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [newComment, setNewComment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getIssue(id).then(setIssue);
  }, [id]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    addComment(id, newComment).then((comment) => {
      setIssue({ ...issue, comments: [...issue.comments, comment] });
      setNewComment('');
    });
  };

  const handleToggleStatus = () => {
    const newStatus = issue.status === 'open' ? 'closed' : 'open';
    updateIssueStatus(id, newStatus).then(() => {
      setIssue({ ...issue, status: newStatus });
    });
  };

  if (!issue) {
    return <Typography sx={{ textAlign: 'center', mt: 5 }}>Loading...</Typography>;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Button 
          variant="outlined" 
          onClick={() => navigate(-1)} 
          startIcon={<ArrowBackIcon />} 
          sx={{ mb: 3 }}
        >
          Back to Issues
        </Button>

        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                {issue.title}
              </Typography>
              <Chip 
                label={issue.status}
                color={issue.status === 'open' ? 'success' : 'error'}
                size="medium"
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
            <Button 
              variant="contained" 
              color={issue.status === 'open' ? 'secondary' : 'primary'} 
              onClick={handleToggleStatus}
            >
              {issue.status === 'open' ? 'Close Issue' : 'Re-open Issue'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'semibold' }}>
            Comments
          </Typography>
          
          <List sx={{ mb: 3 }}>
            {issue.comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card sx={{ mb: 2, borderRadius: 2 }}>
                  <CardContent>
                    <ListItemText primary={comment.text} />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </List>

          <Box sx={{ mt: 3 }}>
            <TextField
              label="Add a comment"
              fullWidth
              multiline
              rows={4}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              margin="normal"
              variant="outlined"
              disabled={issue.status === 'closed'}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddComment}
              disabled={issue.status === 'closed'}
              sx={{ mt: 1, px: 3, py: 1.5 }}
            >
              Add Comment
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default IssueDetail;
