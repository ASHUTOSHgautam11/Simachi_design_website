import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SampleRequest = () => {
  const [sampleData, setSampleData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    projectType: '',
    selectedSamples: [],
    urgency: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sampleProducts = [
    {
      id: 'luxury-wood-oak',
      name: 'Luxury Wood - Oak',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      description: 'Premium oak-inspired luxury vinyl tiles',
      size: '6" x 36"',
      thickness: '5mm'
    },
    {
      id: 'stone-marble-white',
      name: 'Stone Collection - White Marble',
      image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=200&fit=crop',
      description: 'Elegant white marble-look ceramic tiles',
      size: '24" x 24"',
      thickness: '10mm'
    },
    {
      id: 'carpet-berber-grey',
      name: 'Carpet Tiles - Berber Grey',
      image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=300&h=200&fit=crop',
      description: 'Commercial-grade carpet tiles',
      size: '24" x 24"',
      thickness: '6.5mm'
    },
    {
      id: 'vinyl-concrete-industrial',
      name: 'Vinyl - Industrial Concrete',
      image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=200&fit=crop',
      description: 'Modern concrete-look luxury vinyl',
      size: '12" x 24"',
      thickness: '4mm'
    },
    {
      id: 'laminate-walnut-dark',
      name: 'Laminate - Dark Walnut',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      description: 'Rich dark walnut laminate flooring',
      size: '7.5" x 47"',
      thickness: '8mm'
    },
    {
      id: 'ceramic-subway-white',
      name: 'Ceramic - Subway White',
      image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=300&h=200&fit=crop',
      description: 'Classic subway tile design',
      size: '3" x 6"',
      thickness: '8mm'
    }
  ];

  const projectTypes = [
    { value: 'residential', label: 'Residential Project' },
    { value: 'commercial', label: 'Commercial Space' },
    { value: 'hospitality', label: 'Hospitality Venue' },
    { value: 'retail', label: 'Retail Space' },
    { value: 'institutional', label: 'Institutional Building' },
    { value: 'other', label: 'Other' }
  ];

  const urgencyOptions = [
    { value: 'standard', label: 'Standard (5-7 business days)' },
    { value: 'express', label: 'Express (2-3 business days)' },
    { value: 'urgent', label: 'Urgent (Next business day)' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setSampleData(prev => ({ ...prev, [name]: value }));
    
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setSampleData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSampleToggle = (sampleId) => {
    setSampleData(prev => ({
      ...prev,
      selectedSamples: prev?.selectedSamples?.includes(sampleId)
        ? prev?.selectedSamples?.filter(id => id !== sampleId)
        : [...prev?.selectedSamples, sampleId]
    }));
    
    if (errors?.selectedSamples) {
      setErrors(prev => ({ ...prev, selectedSamples: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!sampleData?.name?.trim()) newErrors.name = 'Name is required';
    if (!sampleData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(sampleData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!sampleData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!sampleData?.address?.trim()) newErrors.address = 'Address is required';
    if (!sampleData?.city?.trim()) newErrors.city = 'City is required';
    if (!sampleData?.pincode?.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/?.test(sampleData?.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }
    if (!sampleData?.projectType) newErrors.projectType = 'Please select project type';
    if (sampleData?.selectedSamples?.length === 0) {
      newErrors.selectedSamples = 'Please select at least one sample';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(`Sample request submitted successfully! Your samples will be delivered within ${
      sampleData?.urgency === 'urgent' ? '1 business day' :
      sampleData?.urgency === 'express'? '2-3 business days' : '5-7 business days'
    }.`);
    
    // Reset form
    setSampleData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      pincode: '',
      projectType: '',
      selectedSamples: [],
      urgency: '',
      notes: ''
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="bg-surface rounded-2xl shadow-brand-lg p-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Package" size={24} className="text-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-text-primary">
              Request Free Samples
            </h3>
            <p className="text-text-secondary">
              Get physical samples delivered to your doorstep at no cost
            </p>
          </div>
        </div>

        {/* Sample Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="flex items-center space-x-2 p-3 bg-success/5 rounded-lg">
            <Icon name="Truck" size={18} className="text-success" />
            <span className="text-sm font-medium text-text-primary">Free Delivery</span>
          </div>
          <div className="flex items-center space-x-2 p-3 bg-primary/5 rounded-lg">
            <Icon name="Clock" size={18} className="text-primary" />
            <span className="text-sm font-medium text-text-primary">Quick Dispatch</span>
          </div>
          <div className="flex items-center space-x-2 p-3 bg-accent/5 rounded-lg">
            <Icon name="Shield" size={18} className="text-accent" />
            <span className="text-sm font-medium text-text-primary">Quality Assured</span>
          </div>
          <div className="flex items-center space-x-2 p-3 bg-warning/5 rounded-lg">
            <Icon name="RotateCcw" size={18} className="text-warning" />
            <span className="text-sm font-medium text-text-primary">Easy Returns</span>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Information */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">
            Contact Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={sampleData?.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              error={errors?.name}
              required
            />
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={sampleData?.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              value={sampleData?.phone}
              onChange={handleInputChange}
              placeholder="+91 98765 43210"
              error={errors?.phone}
              required
            />
          </div>
        </div>

        {/* Delivery Address */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">
            Delivery Address
          </h4>
          <div className="space-y-4">
            <Input
              label="Street Address"
              type="text"
              name="address"
              value={sampleData?.address}
              onChange={handleInputChange}
              placeholder="Enter your complete address"
              error={errors?.address}
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="City"
                type="text"
                name="city"
                value={sampleData?.city}
                onChange={handleInputChange}
                placeholder="Enter your city"
                error={errors?.city}
                required
              />
              <Input
                label="Pincode"
                type="text"
                name="pincode"
                value={sampleData?.pincode}
                onChange={handleInputChange}
                placeholder="Enter 6-digit pincode"
                error={errors?.pincode}
                required
              />
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">
            Project Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Project Type"
              options={projectTypes}
              value={sampleData?.projectType}
              onChange={(value) => handleSelectChange('projectType', value)}
              placeholder="Select project type"
              error={errors?.projectType}
              required
            />
            <Select
              label="Delivery Urgency"
              options={urgencyOptions}
              value={sampleData?.urgency}
              onChange={(value) => handleSelectChange('urgency', value)}
              placeholder="Select delivery speed"
              description="Standard delivery is free"
            />
          </div>
        </div>

        {/* Sample Selection */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">
            Select Samples <span className="text-destructive">*</span>
          </h4>
          {errors?.selectedSamples && (
            <p className="text-sm text-destructive mb-4">{errors?.selectedSamples}</p>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleProducts?.map((product) => (
              <div
                key={product?.id}
                className={`border rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                  sampleData?.selectedSamples?.includes(product?.id)
                    ? 'border-primary shadow-brand bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:shadow-sm'
                }`}
                onClick={() => handleSampleToggle(product?.id)}
              >
                <div className="relative">
                  <Image
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      sampleData?.selectedSamples?.includes(product?.id)
                        ? 'bg-primary border-primary' :'bg-surface border-border'
                    }`}>
                      {sampleData?.selectedSamples?.includes(product?.id) && (
                        <Icon name="Check" size={14} className="text-white" />
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h5 className="font-semibold text-text-primary mb-2">
                    {product?.name}
                  </h5>
                  <p className="text-sm text-text-secondary mb-3">
                    {product?.description}
                  </p>
                  <div className="flex justify-between text-xs text-text-secondary">
                    <span>Size: {product?.size}</span>
                    <span>Thickness: {product?.thickness}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-text-secondary">
              <Icon name="Info" size={16} className="inline mr-2" />
              You can select up to 6 samples per request. Each sample is approximately 6" x 6" in size.
            </p>
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Additional Notes
          </label>
          <textarea
            name="notes"
            value={sampleData?.notes}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Any specific requirements, color preferences, or questions about the samples..."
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
            iconName="Package"
            iconPosition="right"
            className="bg-accent hover:bg-accent/90"
          >
            {isSubmitting ? 'Processing Request...' : `Request ${sampleData?.selectedSamples?.length} Sample${sampleData?.selectedSamples?.length !== 1 ? 's' : ''}`}
          </Button>
        </div>
      </form>
      {/* Sample Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Gift" size={20} className="text-primary mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-text-primary mb-2">Sample Program Benefits:</p>
            <ul className="space-y-1 text-text-secondary">
              <li>• Free samples with complimentary delivery across India</li>
              <li>• Keep samples for up to 30 days for thorough evaluation</li>
              <li>• Expert consultation included with every sample order</li>
              <li>• Easy reordering process for additional quantities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SampleRequest;