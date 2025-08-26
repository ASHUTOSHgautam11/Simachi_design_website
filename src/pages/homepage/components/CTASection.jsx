import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e?.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const quickActions = [
    {
      title: "Schedule Consultation",
      description: "Get expert advice for your flooring project",
      icon: "Calendar",
      action: "Schedule Now",
      color: "bg-conversion-accent hover:bg-conversion-accent/90",
      href: "/contact-consultation"
    },
    {
      title: "Request Samples",
      description: "See and feel our premium carpet tiles",
      icon: "Package",
      action: "Order Samples",
      color: "bg-primary hover:bg-primary/90",
      href: "/product-catalog"
    },
    {
      title: "Get Quote",
      description: "Receive detailed pricing for your project",
      icon: "Calculator",
      action: "Get Quote",
      color: "bg-success hover:bg-success/90",
      href: "/contact-consultation"
    }
  ];

  const benefits = [
    "Free design consultation",
    "Professional installation",
    "10-year warranty",
    "Sustainable materials",
    "Expert support"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary via-secondary/95 to-secondary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFFFFF' fill-opacity='0.1'%3E%3Crect width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Sparkles" size={16} />
            <span>Ready to Transform Your Space?</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-accent font-bold mb-6">
            Let's Create Something
            <span className="block text-conversion-accent">Extraordinary Together</span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            From concept to completion, our team of experts will guide you through every step 
            of your flooring journey. Experience the Simachi difference today.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="default"
              size="xl"
              iconName="Calendar"
              iconPosition="left"
              className="bg-conversion-accent hover:bg-conversion-accent/90 text-white border-none shadow-brand-lg"
              onClick={() => window.location.href = '/contact-consultation'}
            >
              Schedule Free Consultation
            </Button>
            <Button
              variant="outline"
              size="xl"
              iconName="Phone"
              iconPosition="left"
              className="border-white text-white hover:bg-white hover:text-secondary"
            >
              Call +91 98765 43210
            </Button>
          </div>

          {/* Benefits List */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            {benefits?.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-conversion-accent" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {quickActions?.map((action, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={action?.icon} size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{action?.title}</h3>
              <p className="text-white/80 mb-4">{action?.description}</p>
              <Button
                variant="default"
                size="sm"
                className={`${action?.color} text-white border-none`}
                onClick={() => window.location.href = action?.href}
              >
                {action?.action}
              </Button>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <Icon name="Mail" size={48} className="text-conversion-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-white/80 mb-6">
              Get the latest design trends, product updates, and exclusive offers delivered to your inbox.
            </p>
            
            {isSubscribed ? (
              <div className="flex items-center justify-center space-x-2 text-conversion-accent">
                <Icon name="CheckCircle" size={20} />
                <span className="font-medium">Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e?.target?.value)}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder-white/60"
                  />
                </div>
                <Button
                  type="submit"
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="bg-conversion-accent hover:bg-conversion-accent/90 text-white border-none"
                >
                  Subscribe
                </Button>
              </form>
            )}
            
            <p className="text-xs text-white/60 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
          <div className="text-center">
            <Icon name="MapPin" size={24} className="text-conversion-accent mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Visit Our Showroom</h4>
            <p className="text-white/80 text-sm">
              123 Design District, Mumbai<br />
              Maharashtra 400001, India
            </p>
          </div>
          
          <div className="text-center">
            <Icon name="Clock" size={24} className="text-conversion-accent mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Business Hours</h4>
            <p className="text-white/80 text-sm">
              Mon - Sat: 9:00 AM - 7:00 PM<br />
              Sunday: 10:00 AM - 5:00 PM
            </p>
          </div>
          
          <div className="text-center">
            <Icon name="Headphones" size={24} className="text-conversion-accent mx-auto mb-3" />
            <h4 className="font-semibold mb-2">24/7 Support</h4>
            <p className="text-white/80 text-sm">
              support@simachidesigns.com<br />
              +91 98765 43210
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;