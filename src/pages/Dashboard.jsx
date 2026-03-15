import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { useProjects } from '../hooks/queries/useProjects';
import { useAllTasks } from '../hooks/queries/useTasks';
import { ErrorAlert, StatCardSkeleton } from '../components/common';
import { StatCard, TasksByStatusChart, UpcomingDueDates, RecentProjects } from '../components/dashboard';

const Dashboard = () => {
  const { 
    data: projects = [], 
    isLoading: projectsLoading, 
    error: projectsError,
    refetch: refetchProjects 
  } = useProjects();
  
  const { 
    data: tasks = [], 
    isLoading: tasksLoading, 
    error: tasksError,
    refetch: refetchTasks 
  } = useAllTasks();

  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'Done').length;
    const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length;

    return {
      totalProjects,
      totalTasks,
      completedTasks,
      inProgressTasks,
    };
  }, [projects, tasks]);

  const isLoading = projectsLoading || tasksLoading;
  const error = projectsError || tasksError;

  if (error) {
    return (
      <ErrorAlert
        title="Failed to load dashboard"
        message={error.message}
        onRetry={() => {
          refetchProjects();
          refetchTasks();
        }}
      />
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome back! Here's an overview of your projects and tasks.
      </Typography>

      {/* Stats Grid - Full width cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {isLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <Grid item xs={6} sm={3} key={i}>
                <StatCardSkeleton />
              </Grid>
            ))}
          </>
        ) : (
          <>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Total Projects"
                value={stats.totalProjects}
                icon={FolderIcon}
                color="#1976d2"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Total Tasks"
                value={stats.totalTasks}
                icon={AssignmentIcon}
                color="#9c27b0"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="In Progress"
                value={stats.inProgressTasks}
                icon={PendingIcon}
                color="#ed6c02"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Completed"
                value={stats.completedTasks}
                icon={CheckCircleIcon}
                color="#2e7d32"
              />
            </Grid>
          </>
        )}
      </Grid>

      {/* Main Content Grid - Equal height columns */}
      <Grid 
        container 
        spacing={2} 
        sx={{ 
          '& > .MuiGrid-item': {
            display: 'flex',
          },
        }}
      >
        {/* Tasks by Status */}
        <Grid item xs={12} md={4}>
          <TasksByStatusChart tasks={tasks} />
        </Grid>
        
        {/* Upcoming Due Dates */}
        <Grid item xs={12} md={4}>
          <UpcomingDueDates tasks={tasks} projects={projects} />
        </Grid>
        
        {/* Recent Projects */}
        <Grid item xs={12} md={4}>
          <RecentProjects projects={projects} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
