import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import { useProjects } from '../hooks/queries/useProjects';
import { useAllTasks } from '../hooks/queries/useTasks';
import { ErrorAlert } from '../components/common';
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
    const todoCount = tasks.filter((t) => t.status === 'Todo').length;

    return {
      totalProjects,
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoCount,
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
    <Box sx={{ mx: -3, mt: -3 }}>
      <Box sx={{ px: 3, pb: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight={600}>
          Dashboard
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Welcome back! Here's an overview of your projects and tasks.
        </Typography>

        {/* Stats Grid - Full width cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={i}>
                <Skeleton variant="rounded" height={90} />
              </Grid>
            ))
          ) : (
            <>
              <Grid size={{ xs: 6, md: 3 }}>
                <StatCard
                  title="Total Projects"
                  value={stats.totalProjects}
                  icon={FolderIcon}
                  color="#1976d2"
                />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
                <StatCard
                  title="Total Tasks"
                  value={stats.totalTasks}
                  icon={AssignmentIcon}
                  color="#9c27b0"
                />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
                <StatCard
                  title="In Progress"
                  value={stats.inProgressTasks}
                  icon={PendingIcon}
                  color="#ed6c02"
                />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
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

        {/* Main Content Grid - 12 column system, equal height */}
        <Grid container spacing={2}>
          {/* Tasks by Status */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TasksByStatusChart tasks={tasks} />
          </Grid>
          
          {/* Upcoming Due Dates */}
          <Grid size={{ xs: 12, md: 4 }}>
            <UpcomingDueDates tasks={tasks} projects={projects} />
          </Grid>
          
          {/* Recent Projects */}
          <Grid size={{ xs: 12, md: 4 }}>
            <RecentProjects projects={projects} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
