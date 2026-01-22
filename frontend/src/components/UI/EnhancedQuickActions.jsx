import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { 
  FiBook, 
  FiCalendar, 
  FiAward, 
  FiFileText, 
  FiUsers, 
  FiSettings, 
  FiTrendingUp,
  FiBookOpen,
  FiEdit3,
  FiCheckSquare,
  FiTarget,
  FiLibrary,
  FiClipboard,
  FiUserCheck,
  FiBarChart2
} from 'react-icons/fi';

const QuickActionsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const QuickActionCard = styled.div`
  background: white;
  border-radius: 1.25rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #e5e7eb;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 12px 25px -8px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(-4px) scale(1.01);
  }
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
    
    &:hover {
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 12px 25px -8px rgba(0, 0, 0, 0.3);
    }
  }
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          border-color: #3b82f6;
          
          &:hover {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            border-color: #2563eb;
          }
          
          .dark & {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            border-color: #2563eb;
            
            &:hover {
              background: linear-gradient(135deg, #1d4ed8, #1e40af);
            }
          }
        `;
      case 'success':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          border-color: #10b981;
          
          &:hover {
            background: linear-gradient(135deg, #059669, #047857);
            border-color: #059669;
          }
          
          .dark & {
            background: linear-gradient(135deg, #059669, #047857);
            border-color: #059669;
            
            &:hover {
              background: linear-gradient(135deg, #047857, #065f46);
            }
          }
        `;
      case 'warning':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          border-color: #f59e0b;
          
          &:hover {
            background: linear-gradient(135deg, #d97706, #b45309);
            border-color: #d97706;
          }
          
          .dark & {
            background: linear-gradient(135deg, #d97706, #b45309);
            border-color: #d97706;
            
            &:hover {
              background: linear-gradient(135deg, #b45309, #92400e);
            }
          }
        `;
      case 'danger':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border-color: #ef4444;
          
          &:hover {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
            border-color: #dc2626;
          }
          
          .dark & {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
            border-color: #dc2626;
            
            &:hover {
              background: linear-gradient(135deg, #b91c1c, #991b1b);
            }
          }
        `;
      case 'info':
        return `
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          border-color: #06b6d4;
          
          &:hover {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            border-color: #0891b2;
          }
          
          .dark & {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            border-color: #0891b2;
            
            &:hover {
              background: linear-gradient(135deg, #0e7490, #155e75);
            }
          }
        `;
      case 'purple':
        return `
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          border-color: #8b5cf6;
          
          &:hover {
            background: linear-gradient(135deg, #7c3aed, #6d28d9);
            border-color: #7c3aed;
          }
          
          .dark & {
            background: linear-gradient(135deg, #7c3aed, #6d28d9);
            border-color: #7c3aed;
            
            &:hover {
              background: linear-gradient(135deg, #6d28d9, #5b21b6);
            }
          }
        `;
      default:
        return `
          &:hover {
            border-color: #3b82f6;
          }
        `;
    }
  }}
`;

const CardIcon = styled.div`
  width: 4rem;
  height: 4rem;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      case 'success':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      case 'warning':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      case 'danger':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      case 'info':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      case 'purple':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      default:
        return `
          background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
          color: #6b7280;
          
          .dark & {
            background: linear-gradient(135deg, #374151, #4b5563);
            color: #9ca3af;
          }
        `;
    }
  }}
`;

const CardContent = styled.div`
  flex: 1;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 0.75rem 0;
  line-height: 1.3;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
      case 'success':
      case 'warning':
      case 'danger':
      case 'info':
      case 'purple':
        return `
          color: white;
        `;
      default:
        return `
          color: #1f2937;
          
          .dark & {
            color: #f3f4f6;
          }
        `;
    }
  }}
`;

const CardDescription = styled.p`
  font-size: 0.875rem;
  margin: 0;
  line-height: 1.5;
  opacity: 0.9;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
      case 'success':
      case 'warning':
      case 'danger':
      case 'info':
      case 'purple':
        return `
          color: rgba(255, 255, 255, 0.9);
        `;
      default:
        return `
          color: #6b7280;
          
          .dark & {
            color: #9ca3af;
          }
        `;
    }
  }}
`;

const CardBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
  
  ${props => {
    switch (props.variant) {
      case 'primary':
      case 'success':
      case 'warning':
      case 'danger':
      case 'info':
      case 'purple':
        return `
          background: rgba(255, 255, 255, 0.2);
          color: white;
        `;
      default:
        return `
          background: #f3f4f6;
          color: #6b7280;
          
          .dark & {
            background: #374151;
            color: #9ca3af;
          }
        `;
    }
  }}
`;

const QuickActionsHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const QuickActionsTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  color: #1f2937;
  margin: 0 0 1rem 0;
  line-height: 1.2;
  
  .dark & {
    color: #f3f4f6;
  }
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const QuickActionsSubtitle = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0;
  max-width: 600px;
  margin: 0 auto;
  
  .dark & {
    color: #9ca3af;
  }
`;

const EnhancedQuickActions = ({ userRole = 'student' }) => {
  const navigate = useNavigate();

  const getQuickActions = () => {
    switch (userRole) {
      case 'student':
        return [
          {
            id: 'journal',
            title: 'My Journal',
            description: 'Track your daily thoughts and tasks',
            icon: FiBook,
            variant: 'primary',
            badge: 'New',
            path: '/journal'
          },
          {
            id: 'attendance',
            title: 'Attendance',
            description: 'View your attendance history',
            icon: FiCalendar,
            variant: 'success',
            path: '/student/attendance'
          },
          {
            id: 'assignments',
            title: 'Assignments',
            description: 'Check and submit assignments',
            icon: FiFileText,
            variant: 'warning',
            badge: '3 Pending',
            path: '/student/assignments'
          },
          {
            id: 'grades',
            title: 'Grades',
            description: 'View your academic performance',
            icon: FiAward,
            variant: 'info',
            path: '/student/grades'
          }
        ];
      case 'faculty':
        return [
          {
            id: 'attendance',
            title: 'Mark Attendance',
            description: 'Manage class attendance',
            icon: FiCheckSquare,
            variant: 'primary',
            path: '/faculty/attendance'
          },
          {
            id: 'assignments',
            title: 'Assignments',
            description: 'Create and manage assignments',
            icon: FiEdit3,
            variant: 'success',
            badge: '2 Active',
            path: '/faculty/assignments'
          },
          {
            id: 'grades',
            title: 'Grade Records',
            description: 'Manage student grades',
            icon: FiBarChart2,
            variant: 'warning',
            path: '/faculty/addmarks'
          },
          {
            id: 'materials',
            title: 'Study Materials',
            description: 'Upload course materials',
            icon: FiLibrary,
            variant: 'info',
            path: '/faculty/material'
          }
        ];
      case 'admin':
        return [
          {
            id: 'students',
            title: 'Student Records',
            description: 'Manage student records',
            icon: FiUsers,
            variant: 'primary',
            path: '/admin/student'
          },
          {
            id: 'faculty',
            title: 'Faculty Records',
            description: 'Manage faculty accounts',
            icon: FiUserCheck,
            variant: 'success',
            path: '/admin/faculty'
          },
          {
            id: 'subjects',
            title: 'Subject Records',
            description: 'Manage subjects and courses',
            icon: FiBookOpen,
            variant: 'warning',
            path: '/admin/subjects'
          },
          {
            id: 'exams',
            title: 'Exam Records',
            description: 'Manage examinations',
            icon: FiClipboard,
            variant: 'info',
            path: '/admin/exam'
          }
        ];
      default:
        return [];
    }
  };

  const handleCardClick = (path) => {
    navigate(path);
  };

  const quickActions = getQuickActions();

  return (
    <>
      <QuickActionsHeader>
        <QuickActionsTitle>Quick Actions</QuickActionsTitle>
        <QuickActionsSubtitle>
          Access your most frequently used features and tools
        </QuickActionsSubtitle>
      </QuickActionsHeader>
      
      <QuickActionsContainer>
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <QuickActionCard
              key={action.id}
              variant={action.variant}
              onClick={() => handleCardClick(action.path)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleCardClick(action.path);
                }
              }}
            >
              {action.badge && (
                <CardBadge variant={action.variant}>
                  {action.badge}
                </CardBadge>
              )}
              <CardIcon variant={action.variant}>
                <Icon />
              </CardIcon>
              <CardContent>
                <CardTitle variant={action.variant}>
                  {action.title}
                </CardTitle>
                <CardDescription variant={action.variant}>
                  {action.description}
                </CardDescription>
              </CardContent>
            </QuickActionCard>
          );
        })}
      </QuickActionsContainer>
    </>
  );
};

export default EnhancedQuickActions;
