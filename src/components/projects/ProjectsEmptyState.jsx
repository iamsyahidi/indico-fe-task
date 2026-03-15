import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import FolderOffIcon from '@mui/icons-material/FolderOff';
import AddIcon from '@mui/icons-material/Add';

const ProjectsEmptyState = ({ hasFilters, onClearFilters, onCreateProject }) => {
  if (hasFilters) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
        }}
      >
        <FolderOffIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" gutterBottom>
          No projects found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Try adjusting your search or filter criteria
        </Typography>
        <Button variant="outlined" onClick={onClearFilters}>
          Clear Filters
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
      }}
    >
      <FolderOffIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
      <Typography variant="h6" gutterBottom>
        No projects yet
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Get started by creating your first project
      </Typography>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreateProject}
      >
        Create Project
      </Button>
    </Box>
  );
};

export default ProjectsEmptyState;
