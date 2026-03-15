import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Skeleton from '@mui/material/Skeleton';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { format, parseISO } from 'date-fns';
import { useProject, useUpdateProject } from '../hooks/queries/useProjects';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/queries/useTasks';
import { useSnackbar } from '../hooks/useSnackbar';
import { ErrorAlert, StatusBadge, ConfirmDialog, TaskTableSkeleton } from '../components/common';
import { TaskTable, TaskModal } from '../components/tasks';
import { ProjectFormModal } from '../components/projects';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSnackbar } = useSnackbar();
  
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const {
    data: project,
    isLoading: projectLoading,
    error: projectError,
    refetch: refetchProject,
  } = useProject(id);

  const {
    data: tasks = [],
    isLoading: tasksLoading,
    error: tasksError,
    refetch: refetchTasks,
  } = useTasks(id);

  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();
  const updateProjectMutation = useUpdateProject();

  const handleCreateTask = async (data) => {
    try {
      await createTaskMutation.mutateAsync({
        projectId: id,
        data: {
          ...data,
          dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null,
        },
      });
      setTaskModalOpen(false);
      showSnackbar('Task created successfully', 'success');
    } catch (error) {
      showSnackbar(error.message || 'Failed to create task', 'error');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    setUpdatingTaskId(taskId);
    try {
      await updateTaskMutation.mutateAsync({
        id: taskId,
        data: { status: newStatus },
        projectId: id,
      });
      showSnackbar('Task status updated', 'success');
    } catch (error) {
      showSnackbar(error.message || 'Failed to update task', 'error');
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!taskToDelete) return;
    
    try {
      await deleteTaskMutation.mutateAsync({
        taskId: taskToDelete.id,
        projectId: id,
      });
      setDeleteDialogOpen(false);
      setTaskToDelete(null);
      showSnackbar('Task deleted successfully', 'success');
    } catch (error) {
      showSnackbar(error.message || 'Failed to delete task', 'error');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setTaskToDelete(null);
  };

  const handleEditProject = async (data) => {
    try {
      await updateProjectMutation.mutateAsync({
        id,
        data,
      });
      setEditModalOpen(false);
      showSnackbar('Project updated successfully', 'success');
    } catch (error) {
      showSnackbar(error.message || 'Failed to update project', 'error');
    }
  };

  const error = projectError || tasksError;

  if (error) {
    return (
      <ErrorAlert
        title="Failed to load project"
        message={error.message}
        onRetry={() => {
          refetchProject();
          refetchTasks();
        }}
      />
    );
  }

  if (!projectLoading && !project) {
    return (
      <ErrorAlert
        title="Project not found"
        message="The project you're looking for doesn't exist."
      />
    );
  }

  return (
    <Box>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link
          component="button"
          variant="body2"
          onClick={() => navigate('/projects')}
          underline="hover"
          color="inherit"
        >
          Projects
        </Link>
        <Typography variant="body2" color="text.primary">
          {projectLoading ? <Skeleton width={100} /> : project?.name}
        </Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          alignItems={{ xs: 'flex-start', sm: 'center' }} 
          spacing={1} 
          sx={{ mb: 2 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <IconButton onClick={() => navigate('/projects')} size="small">
              <ArrowBackIcon />
            </IconButton>
            {projectLoading ? (
              <Skeleton width={200} height={40} />
            ) : (
              <>
                <Typography variant="h4" fontWeight={600}>
                  {project?.name}
                </Typography>
                <StatusBadge status={project?.status} />
              </>
            )}
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          {!projectLoading && (
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => setEditModalOpen(true)}
              size="small"
            >
              Edit
            </Button>
          )}
        </Stack>

        {projectLoading ? (
          <Box sx={{ ml: 5 }}>
            <Skeleton width="60%" />
            <Skeleton width={150} sx={{ mt: 1 }} />
          </Box>
        ) : (
          <>
            {project?.description && (
              <Typography color="text.secondary" sx={{ mb: 2, ml: { xs: 0, sm: 5 } }}>
                {project.description}
              </Typography>
            )}

            {project?.dueDate && (
              <Stack direction="row" alignItems="center" spacing={1} sx={{ ml: { xs: 0, sm: 5 } }}>
                <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  Due: {format(parseISO(project.dueDate), 'MMM d, yyyy')}
                </Typography>
              </Stack>
            )}
          </>
        )}
      </Box>

      {/* Tasks Section */}
      <Paper sx={{ p: { xs: 2, sm: 3 } }}>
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
            <Typography variant="h6" fontWeight={600}>
              Tasks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {tasksLoading ? (
                <Skeleton width={120} />
              ) : (
                `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} in this project`
              )}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setTaskModalOpen(true)}
            fullWidth={false}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Add Task
          </Button>
        </Box>

        {tasksLoading ? (
          <TaskTableSkeleton rows={5} />
        ) : (
          <TaskTable
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteClick}
            updatingTaskId={updatingTaskId}
          />
        )}
      </Paper>

      {/* Create Task Modal */}
      <TaskModal
        open={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleCreateTask}
        isLoading={createTaskMutation.isPending}
      />

      {/* Edit Project Modal */}
      <ProjectFormModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        project={project}
        onSubmit={handleEditProject}
        isLoading={updateProjectMutation.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmColor="error"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        isLoading={deleteTaskMutation.isPending}
      />
    </Box>
  );
};

export default ProjectDetail;
