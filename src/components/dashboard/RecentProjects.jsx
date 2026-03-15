import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FolderIcon from '@mui/icons-material/Folder';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';
import { parseISO, formatDistanceToNow } from 'date-fns';
import { StatusBadge } from '../common';

const RecentProjects = ({ projects = [], onCreateProject }) => {
  const navigate = useNavigate();

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4);

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleCreateProject = () => {
    if (onCreateProject) {
      onCreateProject();
    } else {
      navigate('/projects');
    }
  };

  const getRelativeTime = (dateString) => {
    const date = parseISO(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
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
          Recent Projects
        </Typography>

        {recentProjects.length === 0 ? (
          <Box sx={{ 
            flex: 1,
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            gap: 2,
          }}>
            <FolderOpenIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                No projects yet
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Create your first project to get started
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="small"
              startIcon={<AddIcon />}
              onClick={handleCreateProject}
            >
              New Project
            </Button>
          </Box>
        ) : (
          <List disablePadding sx={{ flex: 1 }}>
            {recentProjects.map((project) => (
              <ListItem
                key={project.id}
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
                    '& .chevron-icon': {
                      opacity: 1,
                      transform: 'translateX(0)',
                    },
                  },
                }}
                onClick={() => handleProjectClick(project.id)}
                secondaryAction={
                  <ChevronRightIcon 
                    className="chevron-icon"
                    fontSize="small" 
                    color="action" 
                    sx={{
                      opacity: 0.5,
                      transform: 'translateX(-4px)',
                      transition: 'all 0.2s ease-in-out',
                    }}
                  />
                }
              >
                <ListItemIcon sx={{ minWidth: 36, transition: 'color 0.2s ease' }}>
                  <FolderIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={project.name}
                  secondary={`Updated ${getRelativeTime(project.updatedAt)}`}
                  primaryTypographyProps={{ fontWeight: 500, noWrap: true }}
                  secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  sx={{ mr: 8 }}
                />
                <StatusBadge status={project.status} size="small" />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentProjects;
