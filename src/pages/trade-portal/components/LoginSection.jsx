import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const LoginSection = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [registerData, setRegisterData] = useState({
    companyName: '',
    email: '',
    phone: '',
    profession: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const mockCredentials = {
    email: "architect@simachi.com",
    password: "Design2024"
  };

  const handleLogin = (e) => {
    e?.preventDefault();
    const newErrors = {};

    if (loginData?.email !== mockCredentials?.email) {
      newErrors.email = "Invalid email address";
    }
    if (loginData?.password !== mockCredentials?.password) {
      newErrors.password = "Invalid password";
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    alert('Login successful! Redirecting to dashboard...');
  };

  const handleRegister = (e) => {
    e?.preventDefault();
    const newErrors = {};

    if (!registerData?.companyName) newErrors.companyName = "Company name is required";
    if (!registerData?.email) newErrors.email = "Email is required";
    if (!registerData?.phone) newErrors.phone = "Phone number is required";
    if (!registerData?.profession) newErrors.profession = "Profession is required";
    if (registerData?.password !== registerData?.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    alert('Registration successful! Please check your email for verification.');
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Access Your Professional Portal
          </h2>
          <p className="text-lg text-text-secondary">
            Sign in to your account or create a new professional account to access exclusive resources
          </p>
        </div>

        <div className="bg-surface rounded-2xl shadow-brand-lg overflow-hidden">
          {/* Tab Navigation */}
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors duration-200 ${
                activeTab === 'login' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="LogIn" size={20} className="inline mr-2" />
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors duration-200 ${
                activeTab === 'register' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="UserPlus" size={20} className="inline mr-2" />
              Create Account
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your professional email"
                  value={loginData?.email}
                  onChange={(e) => setLoginData({...loginData, email: e?.target?.value})}
                  error={errors?.email}
                  required
                />
                
                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData?.password}
                  onChange={(e) => setLoginData({...loginData, password: e?.target?.value})}
                  error={errors?.password}
                  required
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-sm text-text-secondary">Remember me</span>
                  </label>
                  <button type="button" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  fullWidth
                  iconName="LogIn"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90"
                >
                  Sign In to Portal
                </Button>

                <div className="text-center text-sm text-text-secondary">
                  Demo Credentials: {mockCredentials?.email} / {mockCredentials?.password}
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Company Name"
                    type="text"
                    placeholder="Your company or firm name"
                    value={registerData?.companyName}
                    onChange={(e) => setRegisterData({...registerData, companyName: e?.target?.value})}
                    error={errors?.companyName}
                    required
                  />
                  
                  <Input
                    label="Professional Email"
                    type="email"
                    placeholder="your.email@company.com"
                    value={registerData?.email}
                    onChange={(e) => setRegisterData({...registerData, email: e?.target?.value})}
                    error={errors?.email}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={registerData?.phone}
                    onChange={(e) => setRegisterData({...registerData, phone: e?.target?.value})}
                    error={errors?.phone}
                    required
                  />
                  
                  <Input
                    label="Profession"
                    type="text"
                    placeholder="Architect / Interior Designer"
                    value={registerData?.profession}
                    onChange={(e) => setRegisterData({...registerData, profession: e?.target?.value})}
                    error={errors?.profession}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Create a strong password"
                    value={registerData?.password}
                    onChange={(e) => setRegisterData({...registerData, password: e?.target?.value})}
                    required
                  />
                  
                  <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    value={registerData?.confirmPassword}
                    onChange={(e) => setRegisterData({...registerData, confirmPassword: e?.target?.value})}
                    error={errors?.confirmPassword}
                    required
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <input type="checkbox" className="mt-1 rounded border-border" required />
                  <span className="text-sm text-text-secondary">
                    I agree to the <button type="button" className="text-primary hover:underline">Terms of Service</button> and <button type="button" className="text-primary hover:underline">Privacy Policy</button>
                  </span>
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  fullWidth
                  iconName="UserPlus"
                  iconPosition="left"
                  className="bg-primary hover:bg-primary/90"
                >
                  Create Professional Account
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginSection;