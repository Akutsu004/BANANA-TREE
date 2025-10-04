import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { RegistrationPage } from './components/RegistrationPage';

type View = 'login' | 'register';
type UserType = 'doctor' | 'admin';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ type: UserType; data: any } | null>(null);

  const handleLogin = (username: string, password: string) => {
    // Mock login validation
    if (username && password) {
      console.log('Login attempt:', { username, password });
      
      // Mock successful login
      setCurrentUser({
        type: 'doctor', // This would be determined by the backend
        data: { username, loginTime: new Date() }
      });
      setIsLoggedIn(true);
      alert(`Welcome ${username}! Login successful.`);
    } else {
      alert('Please enter both username and password');
    }
  };

  const handleRegister = (userType: UserType, formData: any) => {
    console.log(`${userType} registration:`, formData);
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.password) {
      alert('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    // Mock successful registration
    alert(`${userType} registration successful! You can now log in.`);
    setCurrentView('login');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentView('login');
  };

  const navigateToRegister = () => {
    setCurrentView('register');
  };

  const navigateToLogin = () => {
    setCurrentView('login');
  };

  // If logged in, show a responsive dashboard
  if (isLoggedIn && currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
          <h1 className="text-xl md:text-2xl font-bold text-center mb-6">Welcome to the Medical System</h1>
          <div className="space-y-4">
            <div>
              <p className="text-base md:text-lg">
                <span className="font-semibold">User Type:</span> {currentUser.type}
              </p>
              <p className="text-base md:text-lg">
                <span className="font-semibold">Username:</span> {currentUser.data.username}
              </p>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-gray-600 mb-4">
                You have successfully logged into the medical system. This would typically redirect to the appropriate dashboard based on your user type.
              </p>
              <button
                onClick={handleLogout}
                className="w-full bg-[#2a7a6e] text-white py-2 px-4 rounded hover:bg-[#245a50] transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show appropriate view based on current state
  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'login' ? (
        <LoginPage 
          onNavigateToRegister={navigateToRegister}
          onLogin={handleLogin}
        />
      ) : (
        <RegistrationPage 
          onNavigateToLogin={navigateToLogin}
          onRegister={handleRegister}
        />
      )}
    </div>
  );
}