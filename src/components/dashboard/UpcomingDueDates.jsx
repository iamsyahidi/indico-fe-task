import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EventIcon from '@mui/icons-material/Event';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import AddIcon from '@mui/icons-material/Add';
import { format, isAfter, isBefore, addDays, parseISO, formatDistanceToNow } from 'date-fns';

const priorityConfig = {
  High: { color: '#fff', bgcolor: '#d32f2f' },
  Medium: { color: '#fff', bgcolor: '#ed6c02' },
  Low: { color: '#fff', bgcolor: '#2e7d32' },
};

const UpcomingDueDates = ({ tasks = [], projects = [] }) => {
  const navigate = useNavigate();

  const upcomingTasks = useMemo(() => {
    const today = new Date();
    const nextWeek = addDays(today, 7);

    return tasks
      .filter((task) => {
        if (!task.dueDate || task.status === 'Done') return false;
        const dueDate = parseISO(task.dueDate);
        return isBefore(dueDate, nextWeek) && isAfter(dueDate, addDays(today, -1));
      })
      .sort((a, b) => parseISO(a.dueDate) - parseISO(b.dueDate))
      .slice(0, 5);
  }, [tasks]);

  const getProjectName = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    return project?.name || 'Unknown Project';
  };

  const getRelativeTime = (dateString) => {
    const date = parseISO(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const handleTaskClick = (task) => {
    navigate(`/projects/${task.projectId}`);
  };

  const handleCreateTask = () => {
    navigate('/projects');
  };

  return (
    <Card sx={{ 
      height: '100%', 
      minHeight: 350,
      display: 'flex', 
      flexDirection: 'column',
      width: '100%',
    }}>
      <CardContent sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        p: 2.5,
        '&:last-child': { pb: 2.5 },
      }}>
        <Typography variant="h6" gutterBottom fontWeight={600}>
          Upcoming Due Dates
        </Typography>

        {upcomingTasks.length === 0 ? (
          <Box sx={{ 
            flex: 1,
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            gap: 2,
          }}>
            <EventAvailableIcon sx={{ fontSize: 48, color: 'success.light' }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                All caught up! 🎉
              </Typography>
              <Typography variant="caption" color="text.secondary">
                No tasks due in the next 7 days
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={handleCreateTask}
            >
              Create Task
            </Button>
          </Box>
        ) : (
          <List disablePadding sx={{ flex: 1 }}>
            {upcomingTasks.map((task) => {
              const config = priorityConfig[task.priority] || priorityConfig.Medium;
              return (
                <ListItem
                  key={task.id}
                  sx={{
                    px: 1.5,
                    py: 1.25,
                    cursor: 'pointer',
                    borderRadius: 2,
                    mb: 0.5,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': { 
                      bgcolor: 'rgba(25, 118, 210, 0.04)',
                      transform: 'translateX(4px)',
                      '& .MuiListItemIcon-root': {
                        color: 'primary.main',
                      },
                    },
                  }}
                  onClick={() => handleTaskClick(task)}
                >
                  <ListItemIcon sx={{ minWidth: 36, transition: 'color 0.2s ease' }}>
                    <EventIcon color="action" />
                  </ListItemIcon>
                  <ListItemText
                    primary={task.title}
                    secondary={
                      <Typography variant="caption" color="text.secondary" component="span">
                        {getProjectName(task.projectId)} • Due {getRelativeTime(task.dueDate)}
                      </Typography>
                    }
                    primaryTypographyProps={{ noWrap: true, fontWeight: 500 }}
                  />
                  <Chip
                    label={task.priority}
                    size="small"
                    sx={{ 
                      ml: 1, 
                      color: config.color,
                      bgcolor: config.bgcolor,
                      fontWeight: 600,
                      fontSize: '0.7rem',
                    }}
                  />
                </ListItem>
              );
            })}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

export default UpcomingDueDates;
