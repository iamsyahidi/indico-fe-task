import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const StatCard = ({ title, value, icon: Icon, color = '#1976d2' }) => {
  return (
    <Card 
      sx={{ 
        height: '100%',
        '&:hover': {
          transform: 'translateY(-2px)',
          '& .stat-icon-wrapper': {
            transform: 'scale(1.1)',
            boxShadow: `0 4px 12px ${color}40`,
          },
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography 
              color="text.secondary" 
              variant="body2" 
              fontWeight={500}
              sx={{ mb: 0.5 }}
            >
              {title}
            </Typography>
            <Typography variant="h3" component="div" fontWeight={700}>
              {value}
            </Typography>
          </Box>
          {Icon && (
            <Box
              className="stat-icon-wrapper"
              sx={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                bgcolor: `${color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${color}25`,
                transition: 'all 0.3s ease',
              }}
            >
              <Icon sx={{ fontSize: 28, color }} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
