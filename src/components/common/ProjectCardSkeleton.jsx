import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const ProjectCardSkeleton = () => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
          <Skeleton variant="rounded" width={40} height={40} />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="80%" height={28} />
            <Skeleton variant="rounded" width={60} height={24} />
          </Box>
        </Box>
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="60%" sx={{ mb: 2 }} />
        <Stack direction="row" spacing={2}>
          <Skeleton variant="text" width={80} />
          <Skeleton variant="text" width={100} />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ProjectCardSkeleton;
