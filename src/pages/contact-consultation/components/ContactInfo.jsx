import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: 'Phone',
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      primary: '+91 98765 43210',
      secondary: 'Mon-Sat: 9:00 AM - 7:00 PM',
      action: 'Call Now',
      href: 'tel:+919876543210',
      color: 'primary'
    },
    {
      icon: 'Mail',
      title: 'Email Support',
      description: 'Get detailed responses to your queries',
      primary: 'hello@simachidesigns.com',
      secondary: 'Response within 24 hours',
      action: 'Send Email',
      href: 'mailto:hello@simachidesigns.com',
      color: 'accent'
    },
    {
      icon: 'MessageCircle',
      title: 'Live Chat',
      description: 'Instant assistance during business hours',
      primary: 'Available Now',
      secondary: 'Mon-Sat: 9:00 AM - 7:00 PM',
      action: 'Start Chat',
      href: '#',
      color: 'success'
    }
  ];

  const offices = [
    {
      city: 'Mumbai',
      address: `Simachi Designs Showroom\n123 Design District, Bandra West\nMumbai, Maharashtra 400050`,
      phone: '+91 98765 43210',
      email: 'mumbai@simachidesigns.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 6:00 PM',
      mapUrl: 'https://www.google.com/maps?q=19.0596,72.8295&z=14&output=embed'
    },
    {
      city: 'Delhi',
      address: `Simachi Designs Studio\n456 Connaught Place\nNew Delhi, Delhi 110001`,
      phone: '+91 98765 43211',
      email: 'delhi@simachidesigns.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 6:00 PM',
      mapUrl: 'https://www.google.com/maps?q=28.6315,77.2167&z=14&output=embed'
    },
    {
      city: 'Bangalore',
      address: `Simachi Designs Gallery\n789 Brigade Road, MG Road\nBangalore, Karnataka 560025`,
      phone: '+91 98765 43212',
      email: 'bangalore@simachidesigns.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 6:00 PM',
      mapUrl: 'https://www.google.com/maps?q=12.9716,77.5946&z=14&output=embed'
    }
  ];

  const handleChatClick = () => {
    alert('Live chat feature will be available soon! Please use phone or email for immediate assistance.');
  };

  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="bg-surface rounded-2xl shadow-brand-lg p-8">
        <h3 className="text-2xl font-bold text-text-primary mb-6">
          Get In Touch
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods?.map((method, index) => (
            <div key={index} className="text-center p-6 border border-border rounded-xl hover:shadow-brand transition-shadow duration-300">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                method?.color === 'primary' ? 'bg-primary/10' :
                method?.color === 'accent'? 'bg-accent/10' : 'bg-success/10'
              }`}>
                <Icon 
                  name={method?.icon} 
                  size={24} 
                  className={
                    method?.color === 'primary' ? 'text-primary' :
                    method?.color === 'accent'? 'text-accent' : 'text-success'
                  } 
                />
              </div>
              
              <h4 className="text-lg font-semibold text-text-primary mb-2">
                {method?.title}
              </h4>
              <p className="text-text-secondary text-sm mb-4">
                {method?.description}
              </p>
              
              <div className="space-y-2 mb-4">
                <p className="font-medium text-text-primary">
                  {method?.primary}
                </p>
                <p className="text-sm text-text-secondary">
                  {method?.secondary}
                </p>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName={method?.icon}
                iconPosition="left"
                onClick={method?.icon === 'MessageCircle' ? handleChatClick : undefined}
                className={method?.icon !== 'MessageCircle' ? '' : 'cursor-pointer'}
              >
                <a 
                  href={method?.icon !== 'MessageCircle' ? method?.href : undefined}
                  className={method?.icon !== 'MessageCircle' ? 'block w-full' : 'pointer-events-none'}
                >
                  {method?.action}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Office Locations */}
      <div className="bg-surface rounded-2xl shadow-brand-lg p-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-text-primary mb-2">
            Visit Our Showrooms
          </h3>
          <p className="text-text-secondary">
            Experience our premium flooring solutions in person at our design centers across India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {offices?.map((office, index) => (
            <div key={index} className="border border-border rounded-xl overflow-hidden hover:shadow-brand transition-shadow duration-300">
              {/* Map */}
              <div className="h-48 bg-muted">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={`${office?.city} Location`}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={office?.mapUrl}
                  className="rounded-t-xl"
                />
              </div>
              
              {/* Office Details */}
              <div className="p-6">
                <h4 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="MapPin" size={20} className="text-primary mr-2" />
                  {office?.city}
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-text-primary mb-1">Address:</p>
                    <p className="text-sm text-text-secondary whitespace-pre-line">
                      {office?.address}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center space-x-2">
                      <Icon name="Phone" size={16} className="text-primary" />
                      <a 
                        href={`tel:${office?.phone}`}
                        className="text-sm text-text-primary hover:text-primary transition-colors"
                      >
                        {office?.phone}
                      </a>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="Mail" size={16} className="text-primary" />
                      <a 
                        href={`mailto:${office?.email}`}
                        className="text-sm text-text-primary hover:text-primary transition-colors"
                      >
                        {office?.email}
                      </a>
                    </div>
                    
                    <div className="flex items-start space-x-2">
                      <Icon name="Clock" size={16} className="text-primary mt-0.5" />
                      <p className="text-sm text-text-secondary whitespace-pre-line">
                        {office?.hours}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Navigation"
                    iconPosition="left"
                  >
                    <a 
                      href={`https://www.google.com/maps/dir/?api=1&destination=${office?.city}+Simachi+Designs`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Emergency Support */}
      <div className="bg-gradient-to-r from-destructive/10 to-warning/10 rounded-2xl p-8 border border-destructive/20">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="AlertCircle" size={24} className="text-destructive" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-text-primary mb-2">
              Emergency Project Support
            </h4>
            <p className="text-text-secondary mb-4">
              For urgent commercial project needs, installation issues, or time-sensitive inquiries, our emergency support team is available 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="destructive"
                iconName="Phone"
                iconPosition="left"
              >
                <a href="tel:+919876543200" className="block">
                  Emergency: +91 98765 43200
                </a>
              </Button>
              <Button
                variant="outline"
                iconName="Mail"
                iconPosition="left"
              >
                <a href="mailto:emergency@simachidesigns.com" className="block">
                  emergency@simachidesigns.com
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;