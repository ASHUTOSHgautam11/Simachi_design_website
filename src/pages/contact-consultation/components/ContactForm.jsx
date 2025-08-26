import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    timeline: '',
    budget: '',
    message: '',
    newsletter: false,
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypeOptions = [
    { value: 'residential', label: 'Residential Project' },
    { value: 'commercial', label: 'Commercial Space' },
    { value: 'hospitality', label: 'Hospitality Venue' },
    { value: 'institutional', label: 'Institutional Building' },
    { value: 'retail', label: 'Retail Space' },
    { value: 'other', label: 'Other' }
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (Within 1 month)' },
    { value: '1-3months', label: '1-3 months' },
    { value: '3-6months', label: '3-6 months' },
    { value: '6-12months', label: '6-12 months' },
    { value: 'planning', label: 'Planning phase' }
  ];

  const budgetOptions = [
    { value: 'under-5lakh', label: 'Under ₹5 Lakh' },
    { value: '5-15lakh', label: '₹5-15 Lakh' },
    { value: '15-50lakh', label: '₹15-50 Lakh' },
    { value: '50lakh-1crore', label: '₹50 Lakh - 1 Crore' },
    { value: 'above-1crore', label: 'Above ₹1 Crore' },
    { value: 'discuss', label: 'Prefer to discuss' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]{10,}$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData?.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData?.message?.trim()) newErrors.message = 'Please describe your project';
    if (!formData?.terms) newErrors.terms = 'Please accept the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you for your inquiry! Our team will contact you within 24 hours.');
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      projectType: '',
      timeline: '',
      budget: '',
      message: '',
      newsletter: false,
      terms: false
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="bg-surface rounded-2xl shadow-brand-lg p-8">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">
          Start Your Project Journey
        </h3>
        <p className="text-text-secondary">
          Tell us about your vision and we'll help bring it to life with our premium flooring solutions.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            type="text"
            name="firstName"
            value={formData?.firstName}
            onChange={handleInputChange}
            placeholder="Enter your first name"
            error={errors?.firstName}
            required
          />
          <Input
            label="Last Name"
            type="text"
            name="lastName"
            value={formData?.lastName}
            onChange={handleInputChange}
            placeholder="Enter your last name"
            error={errors?.lastName}
            required
          />
        </div>

        {/* Contact Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData?.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
            error={errors?.email}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            value={formData?.phone}
            onChange={handleInputChange}
            placeholder="+91 98765 43210"
            error={errors?.phone}
            required
          />
        </div>

        {/* Company Field */}
        <Input
          label="Company/Organization"
          type="text"
          name="company"
          value={formData?.company}
          onChange={handleInputChange}
          placeholder="Your company name (optional)"
          description="For business inquiries"
        />

        {/* Project Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Project Type"
            options={projectTypeOptions}
            value={formData?.projectType}
            onChange={(value) => handleSelectChange('projectType', value)}
            placeholder="Select project type"
            error={errors?.projectType}
            required
          />
          <Select
            label="Timeline"
            options={timelineOptions}
            value={formData?.timeline}
            onChange={(value) => handleSelectChange('timeline', value)}
            placeholder="Select timeline"
          />
          <Select
            label="Budget Range"
            options={budgetOptions}
            value={formData?.budget}
            onChange={(value) => handleSelectChange('budget', value)}
            placeholder="Select budget"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Project Description <span className="text-destructive">*</span>
          </label>
          <textarea
            name="message"
            value={formData?.message}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Tell us about your project requirements, space details, design preferences, or any specific questions you have..."
          />
          {errors?.message && (
            <p className="mt-1 text-sm text-destructive">{errors?.message}</p>
          )}
        </div>

        {/* Checkboxes */}
        <div className="space-y-4">
          <Checkbox
            label="Subscribe to our newsletter for design inspiration and product updates"
            checked={formData?.newsletter}
            onChange={(e) => handleInputChange(e)}
            name="newsletter"
          />
          <Checkbox
            label="I agree to the Terms of Service and Privacy Policy"
            checked={formData?.terms}
            onChange={(e) => handleInputChange(e)}
            name="terms"
            error={errors?.terms}
            required
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isSubmitting}
            iconName="Send"
            iconPosition="right"
            className="bg-primary hover:bg-primary/90"
          >
            {isSubmitting ? 'Sending Your Inquiry...' : 'Send Inquiry'}
          </Button>
        </div>
      </form>
      {/* Contact Info Footer */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>Response within 24 hours</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} />
            <span>Your data is secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;