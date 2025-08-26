import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ARVisualizationModal = ({ isOpen, onClose, product }) => {
  const [arStep, setArStep] = useState('intro');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !product) return null;

  const handleStartAR = () => {
    setIsLoading(true);
    setArStep('camera');
    
    // Simulate AR loading
    setTimeout(() => {
      setIsLoading(false);
      setArStep('active');
    }, 2000);
  };

  const renderContent = () => {
    switch (arStep) {
      case 'intro':
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="Smartphone" size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-4">
              AR Visualization
            </h3>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">
              See how {product?.name} looks in your actual space using your device's camera. 
              Make sure you have good lighting and a clear view of your floor.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-text-primary mb-2">Requirements:</h4>
              <ul className="text-sm text-text-secondary space-y-1">
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={14} className="text-success" />
                  Camera access enabled
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={14} className="text-success" />
                  Good lighting conditions
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" size={14} className="text-success" />
                  Clear floor space visible
                </li>
              </ul>
            </div>
            <Button
              variant="default"
              onClick={handleStartAR}
              iconName="Camera"
              iconPosition="left"
              iconSize={16}
              className="w-full"
            >
              Start AR Experience
            </Button>
          </div>
        );

      case 'camera':
        return (
          <div className="text-center">
            {isLoading ? (
              <>
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Icon name="Camera" size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Initializing Camera...
                </h3>
                <p className="text-text-secondary mb-6">
                  Please allow camera access when prompted
                </p>
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              </>
            ) : (
              <>
                <div className="bg-black rounded-lg aspect-video mb-6 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Icon name="Camera" size={48} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm opacity-75">Camera feed would appear here</p>
                  </div>
                </div>
                <p className="text-text-secondary mb-4">
                  Point your camera at the floor where you want to see the flooring
                </p>
              </>
            )}
          </div>
        );

      case 'active':
        return (
          <div>
            <div className="bg-gradient-to-br from-muted to-muted/50 rounded-lg aspect-video mb-6 flex items-center justify-center relative overflow-hidden">
              <Image
                src={product?.images?.[0]}
                alt={product?.name}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="text-white text-center">
                  <Icon name="Eye" size={48} className="mx-auto mb-2" />
                  <p className="text-sm">AR View Active</p>
                </div>
              </div>
              
              {/* AR Controls Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
                  <p className="text-white text-sm font-medium">{product?.name}</p>
                  <p className="text-white/80 text-xs">₹{product?.pricePerSqFt}/sq ft</p>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                    <Icon name="RotateCcw" size={18} />
                  </button>
                  <button className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                    <Icon name="ZoomIn" size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                iconName="Camera"
                iconPosition="left"
                iconSize={16}
              >
                Take Screenshot
              </Button>
              <Button
                variant="default"
                iconName="ShoppingCart"
                iconPosition="left"
                iconSize={16}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-brand-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">
            AR Visualization
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {renderContent()}
        </div>

        {/* Footer */}
        {arStep === 'active' && (
          <div className="p-6 border-t border-border">
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setArStep('intro')}
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={16}
            >
              Restart AR Experience
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ARVisualizationModal;