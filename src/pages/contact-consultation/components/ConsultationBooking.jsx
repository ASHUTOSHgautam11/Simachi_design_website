import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const ConsultationBooking = () => {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    consultationType: '',
    preferredDate: '',
    preferredTime: '',
    location: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isBooking, setIsBooking] = useState(false);

  const consultationTypes = [
    { value: 'virtual', label: 'Virtual Consultation (Video Call)' },
    { value: 'showroom', label: 'Showroom Visit' },
    { value: 'site-visit', label: 'On-Site Consultation' },
    { value: 'phone', label: 'Phone Consultation' }
  ];

  const timeSlots = [
    { value: '09:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:00', label: '3:00 PM' },
    { value: '16:00', label: '4:00 PM' },
    { value: '17:00', label: '5:00 PM' }
  ];

  const locations = [
    { value: 'mumbai', label: 'Mumbai Showroom' },
    { value: 'delhi', label: 'Delhi Showroom' },
    { value: 'bangalore', label: 'Bangalore Showroom' },
    { value: 'chennai', label: 'Chennai Showroom' },
    { value: 'pune', label: 'Pune Showroom' },
    { value: 'other', label: 'Other Location' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
    
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setBookingData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateBooking = () => {
    const newErrors = {};

    if (!bookingData?.name?.trim()) newErrors.name = 'Name is required';
    if (!bookingData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(bookingData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!bookingData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!bookingData?.consultationType) newErrors.consultationType = 'Please select consultation type';
    if (!bookingData?.preferredDate) newErrors.preferredDate = 'Please select a date';
    if (!bookingData?.preferredTime) newErrors.preferredTime = 'Please select a time';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleBooking = async (e) => {
    e?.preventDefault();
    
    if (!validateBooking()) return;

    setIsBooking(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Consultation booked successfully! You will receive a confirmation email shortly.');
    
    // Reset form
    setBookingData({
      name: '',
      email: '',
      phone: '',
      consultationType: '',
      preferredDate: '',
      preferredTime: '',
      location: '',
      notes: ''
    });
    
    setIsBooking(false);
  };

  // Get minimum date (today)
  const today = new Date()?.toISOString()?.split('T')?.[0];

  return (
    <div className="bg-surface rounded-2xl shadow-brand-lg p-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Calendar" size={24} className="text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-text-primary">
              Schedule Consultation
            </h3>
            <p className="text-text-secondary">
              Book a personalized session with our design experts
            </p>
          </div>
        </div>

        {/* Consultation Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center space-x-3 p-4 bg-primary/5 rounded-lg">
            <Icon name="Users" size={20} className="text-primary" />
            <div>
              <p className="font-medium text-text-primary">Expert Guidance</p>
              <p className="text-sm text-text-secondary">Professional design advice</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-accent/10 rounded-lg">
            <Icon name="Palette" size={20} className="text-accent" />
            <div>
              <p className="font-medium text-text-primary">Custom Solutions</p>
              <p className="text-sm text-text-secondary">Tailored recommendations</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-success/10 rounded-lg">
            <Icon name="Clock" size={20} className="text-success" />
            <div>
              <p className="font-medium text-text-primary">Free Service</p>
              <p className="text-sm text-text-secondary">No consultation fees</p>
            </div>
          </div>
        </div>
      </div>
      <form onSubmit={handleBooking} className="space-y-6">
        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={bookingData?.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            error={errors?.name}
            required
          />
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={bookingData?.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
            error={errors?.email}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            value={bookingData?.phone}
            onChange={handleInputChange}
            placeholder="+91 98765 43210"
            error={errors?.phone}
            required
          />
        </div>

        {/* Consultation Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Consultation Type"
            options={consultationTypes}
            value={bookingData?.consultationType}
            onChange={(value) => handleSelectChange('consultationType', value)}
            placeholder="Select consultation type"
            error={errors?.consultationType}
            required
          />
          <Select
            label="Location"
            options={locations}
            value={bookingData?.location}
            onChange={(value) => handleSelectChange('location', value)}
            placeholder="Select location"
            description="Required for showroom visits and site consultations"
          />
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Preferred Date"
            type="date"
            name="preferredDate"
            value={bookingData?.preferredDate}
            onChange={handleInputChange}
            min={today}
            error={errors?.preferredDate}
            required
          />
          <Select
            label="Preferred Time"
            options={timeSlots}
            value={bookingData?.preferredTime}
            onChange={(value) => handleSelectChange('preferredTime', value)}
            placeholder="Select time slot"
            error={errors?.preferredTime}
            required
          />
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Additional Notes
          </label>
          <textarea
            name="notes"
            value={bookingData?.notes}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Any specific requirements, questions, or project details you'd like to discuss..."
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isBooking}
            iconName="Calendar"
            iconPosition="right"
            className="bg-conversion-accent hover:bg-conversion-accent/90"
          >
            {isBooking ? 'Booking Consultation...' : 'Book Consultation'}
          </Button>
        </div>
      </form>
      {/* Booking Info */}
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-primary mt-0.5" />
          <div className="text-sm text-text-secondary">
            <p className="font-medium text-text-primary mb-1">What to expect:</p>
            <ul className="space-y-1">
              <li>• Confirmation email within 2 hours</li>
              <li>• Preparation guide sent 24 hours before</li>
              <li>• Consultation duration: 45-60 minutes</li>
              <li>• Follow-up with personalized recommendations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationBooking;