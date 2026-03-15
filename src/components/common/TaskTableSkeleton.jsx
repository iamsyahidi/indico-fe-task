import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';

const TaskTableSkeleton = ({ rows = 5 }) => {
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><Skeleton width={60} /></TableCell>
              <TableCell><Skeleton width={70} /></TableCell>
              <TableCell><Skeleton width={60} /></TableCell>
              <TableCell><Skeleton width={50} /></TableCell>
              <TableCell align="right"><Skeleton width={50} /></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: rows }).map((_, index) => (
              <TableRow key={index}>
                <TableCell><Skeleton width="80%" /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
                <TableCell><Skeleton variant="rounded" width={60} height={24} /></TableCell>
                <TableCell><Skeleton variant="rounded" width={100} height={32} /></TableCell>
                <TableCell align="right"><Skeleton variant="circular" width={32} height={32} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default TaskTableSkeleton;
