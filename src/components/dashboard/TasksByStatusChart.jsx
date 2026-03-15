import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const statusConfig = {
  Todo: { color: '#ed6c02', label: 'To Do' },
  'In Progress': { color: '#1976d2', label: 'In Progress' },
  Done: { color: '#2e7d32', label: 'Done' },
};

const DonutChart = ({ data, total }) => {
  const size = 140;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let currentOffset = 0;
  const segments = Object.entries(statusConfig).map(([status, config]) => {
    const count = data[status] || 0;
    const percentage = total > 0 ? (count / total) * 100 : 0;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -currentOffset;
    currentOffset += (percentage / 100) * circumference;

    return {
      status,
      config,
      count,
      percentage,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  return (
    <Box sx={{ position: 'relative', width: size, height: size, mx: 'auto' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#e0e0e0"
          strokeWidth={strokeWidth}
        />
        {/* Segments */}
        {segments.map(({ status, config, strokeDasharray, strokeDashoffset }) => (
          <circle
            key={status}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={config.color}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
        ))}
      </svg>
      {/* Center text */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" fontWeight={700} lineHeight={1}>
          {total}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Total
        </Typography>
      </Box>
    </Box>
  );
};

const TasksByStatusChart = ({ tasks = [] }) => {
  const statusCounts = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {});

  const total = tasks.length;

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
          Tasks by Status
        </Typography>

        {tasks.length === 0 ? (
          <Box sx={{ 
            flex: 1,
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
          }}>
            <Typography color="text.secondary">
              No tasks available
            </Typography>
          </Box>
        ) : (
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <DonutChart data={statusCounts} total={total} />
            
            {/* Legend */}
            <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
              {Object.entries(statusConfig).map(([status, config]) => {
                const count = statusCounts[status] || 0;
                return (
                  <Box key={status} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        bgcolor: config.color,
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {config.label} ({count})
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default TasksByStatusChart;
