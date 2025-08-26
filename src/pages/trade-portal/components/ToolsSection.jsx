import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ToolsSection = () => {
  const [activeCalculator, setActiveCalculator] = useState('area');
  const [calculatorData, setCalculatorData] = useState({
    length: '',
    width: '',
    wastage: '10',
    pricePerSqFt: '45'
  });
  const [calculationResult, setCalculationResult] = useState(null);

  const professionalTools = [
    {
      id: 'specification',
      title: 'Specification Writer',
      description: 'Generate professional specifications for your projects with our automated tool',
      icon: 'FileEdit',
      features: ['CSI Format', 'Custom Templates', 'Export Options']
    },
    {
      id: 'visualizer',
      title: '3D Room Visualizer',
      description: 'Visualize carpet tiles in real spaces with our advanced 3D rendering tool',
      icon: 'Eye',
      features: ['Real-time Rendering', 'Multiple Angles', 'Lighting Effects']
    },
    {
      id: 'samples',
      title: 'Sample Manager',
      description: 'Track and manage sample orders across multiple projects efficiently',
      icon: 'Package',
      features: ['Order Tracking', 'Project Organization', 'Delivery Status']
    },
    {
      id: 'cad',
      title: 'CAD Integration',
      description: 'Direct integration with popular CAD software for seamless workflow',
      icon: 'Box',
      features: ['AutoCAD Plugin', 'Revit Families', 'SketchUp Components']
    }
  ];

  const calculateArea = () => {
    const length = parseFloat(calculatorData?.length);
    const width = parseFloat(calculatorData?.width);
    const wastage = parseFloat(calculatorData?.wastage);
    const pricePerSqFt = parseFloat(calculatorData?.pricePerSqFt);

    if (length && width) {
      const baseArea = length * width;
      const totalArea = baseArea * (1 + wastage / 100);
      const totalCost = totalArea * pricePerSqFt;
      const tilesNeeded = Math.ceil(totalArea / 2.25); // Assuming 18"x18" tiles

      setCalculationResult({
        baseArea: baseArea?.toFixed(2),
        totalArea: totalArea?.toFixed(2),
        totalCost: totalCost?.toFixed(2),
        tilesNeeded: tilesNeeded
      });
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Professional Design Tools
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Streamline your workflow with our comprehensive suite of professional tools designed specifically for architects and interior designers
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {professionalTools?.map((tool) => (
            <div key={tool?.id} className="bg-surface rounded-xl shadow-brand border border-border p-6 hover:shadow-brand-lg transition-all duration-200 hover-lift">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={tool?.icon} size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {tool?.title}
                </h3>
                <p className="text-text-secondary text-sm mb-4">
                  {tool?.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {tool?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center justify-center space-x-2 text-xs text-text-secondary">
                      <Icon name="Check" size={12} className="text-success" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  iconName="ExternalLink"
                  iconPosition="right"
                  iconSize={14}
                >
                  Launch Tool
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Calculator */}
        <div className="bg-surface rounded-2xl shadow-brand-lg border border-border overflow-hidden">
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 px-8 py-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <Icon name="Calculator" size={24} className="text-primary" />
              <div>
                <h3 className="text-xl font-semibold text-text-primary">
                  Project Cost Calculator
                </h3>
                <p className="text-text-secondary">
                  Calculate material requirements and project costs instantly
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calculator Form */}
              <div className="space-y-6">
                <h4 className="text-lg font-semibold text-text-primary mb-4">
                  Project Details
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Length (ft)"
                    type="number"
                    placeholder="Enter length"
                    value={calculatorData?.length}
                    onChange={(e) => setCalculatorData({...calculatorData, length: e?.target?.value})}
                  />
                  <Input
                    label="Width (ft)"
                    type="number"
                    placeholder="Enter width"
                    value={calculatorData?.width}
                    onChange={(e) => setCalculatorData({...calculatorData, width: e?.target?.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Wastage (%)"
                    type="number"
                    placeholder="10"
                    value={calculatorData?.wastage}
                    onChange={(e) => setCalculatorData({...calculatorData, wastage: e?.target?.value})}
                  />
                  <Input
                    label="Price per Sq Ft (₹)"
                    type="number"
                    placeholder="45"
                    value={calculatorData?.pricePerSqFt}
                    onChange={(e) => setCalculatorData({...calculatorData, pricePerSqFt: e?.target?.value})}
                  />
                </div>

                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  iconName="Calculator"
                  iconPosition="left"
                  onClick={calculateArea}
                  className="bg-primary hover:bg-primary/90"
                >
                  Calculate Project Cost
                </Button>
              </div>

              {/* Results */}
              <div className="bg-muted/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-text-primary mb-4">
                  Calculation Results
                </h4>
                
                {calculationResult ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-text-secondary">Base Area:</span>
                      <span className="font-semibold text-text-primary">{calculationResult?.baseArea} sq ft</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-text-secondary">Total Area (with wastage):</span>
                      <span className="font-semibold text-text-primary">{calculationResult?.totalArea} sq ft</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-text-secondary">Tiles Needed:</span>
                      <span className="font-semibold text-text-primary">{calculationResult?.tilesNeeded} tiles</span>
                    </div>
                    <div className="flex justify-between items-center py-3 bg-primary/10 rounded-lg px-4">
                      <span className="text-primary font-medium">Total Project Cost:</span>
                      <span className="font-bold text-primary text-xl">₹{calculationResult?.totalCost}</span>
                    </div>
                    
                    <div className="pt-4">
                      <Button
                        variant="outline"
                        fullWidth
                        iconName="Download"
                        iconPosition="left"
                        iconSize={16}
                      >
                        Download Estimate PDF
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Icon name="Calculator" size={48} className="text-text-secondary/30 mx-auto mb-4" />
                    <p className="text-text-secondary">
                      Enter project dimensions to see cost calculations
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Integration Partners */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-text-primary mb-8">
            Seamless Software Integration
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Box" size={24} />
              <span className="font-medium">AutoCAD</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Layers" size={24} />
              <span className="font-medium">Revit</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Cube" size={24} />
              <span className="font-medium">SketchUp</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Palette" size={24} />
              <span className="font-medium">3ds Max</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;