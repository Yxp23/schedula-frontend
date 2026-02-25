'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

interface Course {
  id: number;
  code: string;
  title: string;
  description: string;
  credits: number;
  department: string;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [departments, setDepartments] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Load dark mode preference from localStorage
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setDarkMode(true);
    }
    
    fetchCourses();
    fetchDepartments();
  }, []);

  useEffect(() => {
    // Save dark mode preference
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const fetchCourses = async (searchTerm = '', dept = '') => {
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (dept) params.append('department', dept);
      
      const response = await axios.get(`http://localhost:8000/api/courses?${params}`);
      setCourses(response.data.courses);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/departments');
      setDepartments(response.data.departments);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCourses(search, selectedDept);
  };

  const handleDeptFilter = (dept: string) => {
    setSelectedDept(dept);
    fetchCourses(search, dept);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const getDeptColor = (dept: string) => {
    const colors: { [key: string]: string } = {
      'CMPSC': 'from-blue-500 to-cyan-500',
      'MATH': 'from-purple-500 to-pink-500',
      'ENGL': 'from-green-500 to-emerald-500',
      'PHYS': 'from-orange-500 to-red-500',
      'CHEM': 'from-yellow-500 to-amber-500',
    };
    return colors[dept] || 'from-gray-500 to-slate-500';
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="text-center">
          <div className={`w-16 h-16 border-4 ${darkMode ? 'border-blue-500' : 'border-blue-600'} border-t-transparent rounded-full animate-spin mx-auto mb-4`}></div>
          <div className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading courses...</div>
        </div>
      </div>
    );
  }

  return (
    <main className={`min-h-screen overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className={`absolute top-0 -left-4 w-96 h-96 ${darkMode ? 'bg-purple-600' : 'bg-purple-300'} rounded-full mix-blend-multiply filter blur-xl ${darkMode ? 'opacity-20' : 'opacity-30'} animate-blob`}></div>
        <div className={`absolute top-0 -right-4 w-96 h-96 ${darkMode ? 'bg-yellow-600' : 'bg-yellow-300'} rounded-full mix-blend-multiply filter blur-xl ${darkMode ? 'opacity-20' : 'opacity-30'} animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-8 left-20 w-96 h-96 ${darkMode ? 'bg-pink-600' : 'bg-pink-300'} rounded-full mix-blend-multiply filter blur-xl ${darkMode ? 'opacity-20' : 'opacity-30'} animate-blob animation-delay-4000`}></div>
        <div className={`absolute bottom-0 right-20 w-96 h-96 ${darkMode ? 'bg-blue-600' : 'bg-blue-300'} rounded-full mix-blend-multiply filter blur-xl ${darkMode ? 'opacity-20' : 'opacity-30'} animate-blob animation-delay-6000`}></div>
      </div>

      {/* Navigation */}
      <nav className={`relative border-b ${darkMode ? 'border-gray-800 bg-gray-900/80' : 'border-gray-100 bg-white/80'} backdrop-blur-md sticky top-0 z-50 shadow-sm transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Schedula</span>
            </a>
            <div className="flex items-center space-x-6">
              <a href="/" className={`${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition text-sm font-medium`}>Home</a>
              <a href="/courses" className="text-blue-600 font-medium text-sm">Courses</a>
              
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-300`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className={`text-5xl md:text-6xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Course <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Catalog</span>
          </h1>
          <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Discover the perfect courses for your academic journey
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="relative group">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for courses... (e.g., CMPSC 132, Data Structures)"
                className={`w-full px-6 py-4 pr-32 border-2 ${darkMode ? 'border-gray-700 bg-gray-800/80 text-white placeholder-gray-500' : 'border-gray-200 bg-white/80 text-gray-900 placeholder-gray-500'} rounded-2xl focus:outline-none focus:border-blue-500 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300`}
              />
              <button
                type="submit"
                className="absolute right-2 top-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
              >
                Search
              </button>
            </div>
          </form>

          <div className="flex justify-center">
            <div className={`inline-flex gap-3 flex-wrap justify-center ${darkMode ? 'bg-gray-800/60' : 'bg-white/60'} backdrop-blur-sm p-3 rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-sm`}>
              <button
                onClick={() => handleDeptFilter('')}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedDept === ''
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                    : darkMode 
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 hover:scale-105'
                }`}
              >
                All Courses
              </button>
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => handleDeptFilter(dept)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selectedDept === dept
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
                        : 'bg-white text-gray-700 hover:bg-gray-50 hover:scale-105'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6 text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Showing <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{courses.length}</span> course{courses.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {courses.length === 0 ? (
            <div className="col-span-2 text-center py-20">
              <div className={`w-24 h-24 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <svg className={`w-12 h-12 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01" />
                </svg>
              </div>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No courses found matching your search</p>
              <button 
                onClick={() => { setSearch(''); setSelectedDept(''); fetchCourses(); }}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear filters
              </button>
            </div>
          ) : (
            courses.map((course, index) => (
              <div
                key={course.id}
                className={`group relative p-8 rounded-3xl ${darkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-200'} backdrop-blur-sm border hover:border-transparent hover:shadow-2xl transition-all duration-500`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`inline-block px-4 py-2 bg-gradient-to-r ${getDeptColor(course.department)} text-white text-sm font-bold rounded-xl shadow-lg`}>
                    {course.code}
                  </span>
                  <div className="flex items-center space-x-2">
                    <svg className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{course.credits} credits</span>
                  </div>
                </div>

                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'} transition-colors duration-300 line-clamp-2 mb-3`}>
                  {course.title}
                </h3>

                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} leading-relaxed mb-6 line-clamp-3`}>
                  {course.description}
                </p>

                <div className={`flex items-center justify-between pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                  <span className={`inline-flex items-center text-sm font-medium ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    {course.department}
                  </span>
                  <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-sm group-hover:translate-x-1 transition-transform duration-300">
                    View Details
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}