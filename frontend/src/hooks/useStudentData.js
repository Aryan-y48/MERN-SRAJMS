import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import assignmentApi from '../api/assignment.api';
import attendanceApi from '../api/attendance.api';
import gradesApi from '../api/grades.api';
import activityApi from '../api/activity.api';
import libraryApi from '../api/library.api';
import announcementApi from '../api/announcement.api';

export const useStudentData = (studentId) => {
  const [data, setData] = useState({
    assignments: { count: 0, loading: true, error: null },
    attendance: { percentage: 0, loading: true, error: null },
    grades: { latest: 'N/A', loading: true, error: null },
    libraryBooks: { count: 0, loading: true, error: null },
    activities: { list: [], loading: true, error: null },
    announcements: { list: [], loading: true, error: null },
  });

  const [loading, setLoading] = useState(true);

  const fetchAssignments = async () => {
    try {
      setData(prev => ({ ...prev, assignments: { ...prev.assignments, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockAssignments = [
        { _id: '1', title: 'Math Homework', status: 'pending', dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) },
        { _id: '2', title: 'Physics Lab Report', status: 'completed', dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { _id: '3', title: 'Chemistry Assignment', status: 'pending', dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }
      ];
      const pendingCount = mockAssignments.filter(a => a.status !== 'completed').length;
      setData(prev => ({
        ...prev,
        assignments: { count: pendingCount, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching assignments:', error);
      setData(prev => ({
        ...prev,
        assignments: { count: 0, loading: false, error: error.message }
      }));
    }
  };

  const fetchAttendance = async () => {
    try {
      setData(prev => ({ ...prev, attendance: { ...prev.attendance, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 800));
      const mockAttendance = { percentage: 92, presentDays: 18, totalDays: 20 };
      setData(prev => ({
        ...prev,
        attendance: { percentage: mockAttendance.percentage, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching attendance:', error);
      setData(prev => ({
        ...prev,
        attendance: { percentage: 0, loading: false, error: error.message }
      }));
    }
  };

  const fetchGrades = async () => {
    try {
      setData(prev => ({ ...prev, grades: { ...prev.grades, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 600));
      const mockGrades = { grade: 'A+', gpa: 3.8 };
      setData(prev => ({
        ...prev,
        grades: { latest: mockGrades.grade, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching grades:', error);
      setData(prev => ({
        ...prev,
        grades: { latest: 'N/A', loading: false, error: error.message }
      }));
    }
  };

  const fetchLibraryBooks = async () => {
    try {
      setData(prev => ({ ...prev, libraryBooks: { ...prev.libraryBooks, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 700));
      const mockLibraryBooks = [
        { _id: '1', title: 'Physics Fundamentals', author: 'John Doe', borrowedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
        { _id: '2', title: 'Chemistry Guide', author: 'Jane Smith', borrowedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }
      ];
      setData(prev => ({
        ...prev,
        libraryBooks: { count: mockLibraryBooks.length, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching library books:', error);
      setData(prev => ({
        ...prev,
        libraryBooks: { count: 0, loading: false, error: error.message }
      }));
    }
  };

  const fetchActivities = async () => {
    try {
      setData(prev => ({ ...prev, activities: { ...prev.activities, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 900));
      const mockActivities = [
        { type: 'assignment', title: 'Math Homework Submitted', description: 'Submitted on time', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { type: 'grade', title: 'Physics Test Result', description: 'Score: 95/100', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
        { type: 'attendance', title: 'Attendance Marked', description: 'Present in Physics class', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
        { type: 'assignment', title: 'New Assignment Posted', description: 'Chemistry Lab Report', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
        { type: 'grade', title: 'Math Quiz Result', description: 'Score: 88/100', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
      ];
      setData(prev => ({
        ...prev,
        activities: { list: mockActivities, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching activities:', error);
      setData(prev => ({
        ...prev,
        activities: { list: [], loading: false, error: error.message }
      }));
    }
  };

  const fetchAnnouncements = async () => {
    try {
      setData(prev => ({ ...prev, announcements: { ...prev.announcements, loading: true, error: null } }));
      // Mock API call - replace with real API when available
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockAnnouncements = [
        { title: 'Midterm Exam Schedule', content: 'Exams will start from next Monday', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
        { title: 'Holiday Notice', content: 'College will remain closed on Friday', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
        { title: 'Library Hours Extended', content: 'Library will remain open till 9 PM during exams', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) }
      ];
      setData(prev => ({
        ...prev,
        announcements: { list: mockAnnouncements, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Error fetching announcements:', error);
      setData(prev => ({
        ...prev,
        announcements: { list: [], loading: false, error: error.message }
      }));
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    await Promise.all([
      fetchAssignments(),
      fetchAttendance(),
      fetchGrades(),
      fetchLibraryBooks(),
      fetchActivities(),
      fetchAnnouncements()
    ]);
    setLoading(false);
  };

  useEffect(() => {
    if (studentId) {
      fetchAllData();
    }
  }, [studentId]);

  const refetch = (dataType) => {
    switch (dataType) {
      case 'assignments':
        fetchAssignments();
        break;
      case 'attendance':
        fetchAttendance();
        break;
      case 'grades':
        fetchGrades();
        break;
      case 'library':
        fetchLibraryBooks();
        break;
      case 'activities':
        fetchActivities();
        break;
      case 'announcements':
        fetchAnnouncements();
        break;
      default:
        fetchAllData();
    }
  };

  return {
    data,
    loading,
    refetch,
    fetchAllData
  };
};
