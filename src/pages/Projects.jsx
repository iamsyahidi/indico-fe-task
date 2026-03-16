import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import AddIcon from '@mui/icons-material/Add';
import { useProjects, useCreateProject } from '../hooks/queries/useProjects';
import { useSnackbar } from '../hooks/useSnackbar';
import { ErrorAlert } from '../components/common';
import {
  ProjectCard,
  ProjectsFilter,
  ProjectsEmptyState,
  ProjectFormModal,
} from '../components/projects';

const Projects = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const { showSnackbar } = useSnackbar();

  const {
    data: projects = [],
    isLoading,
    error,
    refetch,
  } = useProjects();

  const createProjectMutation = useCreateProject();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus = !statusFilter || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const hasFilters = search || statusFilter;

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('');
  };

  const handleCreateProject = () => {
    setCreateModalOpen(true);
  };

  const handleCreateSubmit = async (data) => {
    try {
      await createProjectMutation.mutateAsync(data);
      setCreateModalOpen(false);
      showSnackbar('Project created successfully', 'success');
    } catch (error) {
      showSnackbar(error.message || 'Failed to create project', 'error');
    }
  };

  if (error) {
    return (
      <ErrorAlert
        title="Failed to load projects"
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" gutterBottom fontWeight={600}>
            Projects
          </Typography>
          <Typography color="text.secondary">
            Manage and track all your projects
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateProject}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          New Project
        </Button>
      </Box>

      <ProjectsFilter
        search={search}
        onSearchChange={setSearch}
        status={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {isLoading ? (
        <Grid container spacing={3}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
              <Skeleton variant="rounded" height={200} />
            </Grid>
          ))}
        </Grid>
      ) : filteredProjects.length === 0 ? (
        <ProjectsEmptyState
          hasFilters={hasFilters}
          onClearFilters={handleClearFilters}
          onCreateProject={handleCreateProject}
        />
      ) : (
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Mobile FAB for creating project */}
      <Button
        variant="contained"
        onClick={handleCreateProject}
        sx={{
          display: { xs: 'flex', sm: 'none' },
          position: 'fixed',
          bottom: 24,
          right: 24,
          borderRadius: '50%',
          minWidth: 56,
          width: 56,
          height: 56,
          boxShadow: 3,
        }}
      >
        <AddIcon />
      </Button>

      {/* Create Project Modal */}
      <ProjectFormModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateSubmit}
        isLoading={createProjectMutation.isPending}
      />
    </Box>
  );
};

export default Projects;
