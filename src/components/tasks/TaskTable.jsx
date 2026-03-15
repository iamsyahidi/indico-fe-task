import { useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import AssignmentIcon from '@mui/icons-material/Assignment';
import TaskStatusSelect from './TaskStatusSelect';
import TaskPriorityChip from './TaskPriorityChip';

const TaskTable = ({ 
  tasks = [], 
  onStatusChange, 
  onDelete,
  updatingTaskId = null,
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedTasks = tasks.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (tasks.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
        }}
      >
        <AssignmentIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" gutterBottom>
          No tasks yet
        </Typography>
        <Typography color="text.secondary">
          Create a task to get started
        </Typography>
      </Box>
    );
  }

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, bgcolor: 'grey.50' }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 600, bgcolor: 'grey.50' }}>Assignee</TableCell>
              <TableCell sx={{ fontWeight: 600, bgcolor: 'grey.50' }}>Priority</TableCell>
              <TableCell sx={{ fontWeight: 600, bgcolor: 'grey.50' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, bgcolor: 'grey.50' }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTasks.map((task) => (
              <TableRow
                key={task.id}
                sx={{ 
                  '&:last-child td, &:last-child th': { border: 0 },
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: 'rgba(25, 118, 210, 0.04)',
                    '& .delete-button': {
                      opacity: 1,
                    },
                  },
                }}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>
                    {task.title}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {task.assignee || '-'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <TaskPriorityChip priority={task.priority} />
                </TableCell>
                <TableCell>
                  <TaskStatusSelect
                    value={task.status}
                    onChange={(newStatus) => onStatusChange(task.id, newStatus)}
                    disabled={updatingTaskId === task.id}
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Delete task">
                    <IconButton
                      className="delete-button"
                      size="small"
                      color="error"
                      onClick={() => onDelete(task)}
                      sx={{
                        opacity: 0.6,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          opacity: 1,
                          bgcolor: 'error.light',
                          color: 'white',
                        },
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {tasks.length > 10 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={tasks.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </Paper>
  );
};

export default TaskTable;
