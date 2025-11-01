import { useCallback, useState, useMemo, useEffect } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
  type Connection,
  type Edge,
  type Node,
  MarkerType,
  Handle,
  Position,
  ReactFlowProvider,
  BaseEdge,
  EdgeProps,
  getSmoothStepPath,
  EdgeLabelRenderer,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Hotel, Landmark, Navigation, MoreVertical, Plus, MapPin, List, Grid, ChevronLeft, ChevronRight, IndianRupee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator,
} from '@/components/ui/context-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HotelSearchPopover } from '@/components/HotelSearchPopover';
import { DynamicPricingPanel } from '@/components/DynamicPricingPanel';

interface Hotel {
  id: string;
  name: string;
  tier: string;
  distanceFromCenter: string;
  pricePerNight: number;
  rating: number;
}

const AnimatedEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  label,
  labelStyle,
  labelShowBg,
  labelBgStyle,
  labelBgPadding,
  labelBgBorderRadius,
}: EdgeProps) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          strokeDasharray: '8,8',
          strokeWidth: 3,
          stroke: 'hsl(var(--primary))',
          animation: 'dashedAnimation 1s linear infinite',
        }}
      />
      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
              ...labelStyle,
            }}
            className="nodrag nopan"
          >
            <Button
              variant="outline"
              size="sm"
              className="bg-card/95 backdrop-blur-sm shadow-md hover:scale-105 transition-transform pointer-events-auto text-xs"
            >
              {label}
            </Button>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

const CityGroupNode = ({ data }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    whileHover={{ scale: 1.02 }}
    className="relative bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/40 rounded-3xl shadow-2xl backdrop-blur-sm overflow-hidden hover-elevate transition-all duration-200"
  >
    <Handle 
      type="target" 
      position={Position.Left} 
      id="left"
      className="!w-4 !h-4 !bg-primary !border-2 !border-background transition-all hover:!scale-125"
    />
    <Handle 
      type="source" 
      position={Position.Right} 
      id="right"
      className="!w-4 !h-4 !bg-primary !border-2 !border-background transition-all hover:!scale-125"
    />
    
    {/* Header */}
    <div className="flex items-center gap-4 px-10 py-6 border-b-2 border-primary/30">
      <motion.div 
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.5 }}
        className="p-3 bg-primary/20 rounded-xl"
      >
        <Navigation className="w-8 h-8 text-primary" />
      </motion.div>
      <div>
        <div className="font-bold text-2xl text-primary">{data.label}</div>
        <div className="text-sm text-muted-foreground font-medium">{data.type}</div>
      </div>
    </div>

    {/* Two-column layout with vertical divider */}
    <div className="flex min-h-[280px]">
      {/* STAY Section */}
      <div className="flex-1 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Hotel className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Stay</h3>
        </div>
        <div className="space-y-2 min-h-[200px]">
          {/* Hotels will be positioned here */}
        </div>
      </div>

      {/* Vertical Divider */}
      <div className="w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

      {/* PLACES TO VISIT Section */}
      <div className="flex-1 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Landmark className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Places to Visit</h3>
        </div>
        <div className="space-y-2 min-h-[200px]">
          {/* POIs will be positioned here */}
        </div>
      </div>
    </div>
  </motion.div>
);

const HotelNode = ({ data }: any) => {
  const [showSearch, setShowSearch] = useState(false);

  const mockHotels: Hotel[] = [
    { id: 'h1', name: 'Coorg Valley Resort', tier: 'Mid-range', distanceFromCenter: '2.3 km', pricePerNight: 3500, rating: 4.2 },
    { id: 'h2', name: 'Luxury Hillside Retreat', tier: 'Premium', distanceFromCenter: '1.8 km', pricePerNight: 8500, rating: 4.8 },
    { id: 'h3', name: 'Budget Stay Inn', tier: 'Budget', distanceFromCenter: '3.5 km', pricePerNight: 1500, rating: 3.9 },
    { id: 'h4', name: 'Green Valley Palace', tier: 'Premium', distanceFromCenter: '2.0 km', pricePerNight: 7200, rating: 4.6 },
    { id: 'h5', name: 'Coorg Comfort Lodge', tier: 'Mid-range', distanceFromCenter: '2.8 km', pricePerNight: 3200, rating: 4.1 },
  ];

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-4 bg-gradient-to-br from-card to-card/80 border-2 border-primary/30 rounded-2xl shadow-lg min-w-[220px] cursor-move backdrop-blur-sm hover-elevate transition-all duration-200"
        >
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="p-2 bg-primary/20 rounded-lg"
            >
              <Hotel className="w-6 h-6 text-primary" />
            </motion.div>
            <div>
              <div className="font-semibold text-sm">{data.label}</div>
              <div className="text-xs text-muted-foreground font-medium">{data.tier}</div>
            </div>
          </div>
        </motion.div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-64">
        <div className="p-2">
          <HotelSearchPopover
            currentHotel={data.label}
            onSelect={(hotel) => {
              console.log('Selected hotel:', hotel);
              data.onChangeHotel?.(data.id, hotel);
            }}
            hotels={mockHotels}
            open={showSearch}
            onOpenChange={setShowSearch}
          />
        </div>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={() => data.onChangeTier?.(data.id)}>
          Change Hotel Tier
        </ContextMenuItem>
        <ContextMenuItem onClick={() => data.onRemove?.(data.id)} className="text-destructive">
          Remove Hotel
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

const PoiNode = ({ data }: any) => (
  <ContextMenu>
    <ContextMenuTrigger>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="px-5 py-3 bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/40 rounded-xl shadow-md min-w-[180px] cursor-move backdrop-blur-sm hover-elevate transition-all duration-200"
      >
        <div className="flex items-center gap-2.5">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="p-1.5 bg-accent/30 rounded-lg"
          >
            <Landmark className="w-5 h-5 text-accent-foreground" />
          </motion.div>
          <div>
            <div className="font-medium text-sm">{data.label}</div>
            <div className="text-xs text-muted-foreground">{data.duration}min visit</div>
          </div>
        </div>
      </motion.div>
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem onClick={() => data.onEdit?.(data.id)}>
        Edit Visit Duration
      </ContextMenuItem>
      <ContextMenuItem onClick={() => data.onRemove?.(data.id)} className="text-destructive">
        Remove POI
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);

const CustomPlaceNode = ({ data }: any) => (
  <ContextMenu>
    <ContextMenuTrigger>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, type: "spring" }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="px-5 py-3 bg-gradient-to-br from-secondary/30 to-secondary/15 border-2 border-secondary/50 rounded-xl shadow-md min-w-[200px] cursor-move backdrop-blur-sm hover-elevate transition-all duration-200"
      >
        <Handle 
          type="target" 
          position={Position.Left} 
          className="!w-3 !h-3 !bg-secondary !border-2 !border-background transition-all hover:!scale-125"
        />
        <Handle 
          type="source" 
          position={Position.Right} 
          className="!w-3 !h-3 !bg-secondary !border-2 !border-background transition-all hover:!scale-125"
        />
        <div className="flex items-center gap-2.5">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="p-1.5 bg-secondary/40 rounded-lg"
          >
            <MapPin className="w-5 h-5 text-secondary-foreground" />
          </motion.div>
          <div className="flex-1">
            <div className="font-semibold text-sm">{data.label}</div>
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs text-muted-foreground capitalize">{data.category}</div>
              {data.estimatedCost > 0 && (
                <div className="text-xs font-medium text-primary">₹{data.estimatedCost.toLocaleString('en-IN')}</div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem onClick={() => data.onEdit?.(data.id)}>
        Edit Place
      </ContextMenuItem>
      <ContextMenuItem onClick={() => data.onRemove?.(data.id)} className="text-destructive">
        Remove Place
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);

const nodeTypes = {
  cityGroup: CityGroupNode,
  hotel: HotelNode,
  poi: PoiNode,
  customPlace: CustomPlaceNode,
};

const edgeTypes = {
  animated: AnimatedEdge,
};

interface TripFlowMapProps {
  initialNodes?: Node[];
  initialEdges?: Edge[];
  onNodeRemove?: (nodeId: string) => void;
  onHotelTierChange?: (nodeId: string, newTier: string) => void;
  onHotelChange?: (nodeId: string, hotel: Hotel) => void;
  onAddStop?: (sourceId: string, targetId: string) => void;
  lang?: 'en' | 'hi';
}

function TripFlowMapInner({
  initialNodes = [],
  initialEdges = [],
  onNodeRemove,
  onHotelTierChange,
  onHotelChange,
  onAddStop,
  lang = 'en',
}: TripFlowMapProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [showAddPlaceDialog, setShowAddPlaceDialog] = useState(false);
  const [editingPlaceId, setEditingPlaceId] = useState<string | null>(null);
  const [newPlace, setNewPlace] = useState({
    name: '',
    category: 'attraction',
    estimatedCost: 0,
  });
  
  // Get React Flow instance for coordinate transformation
  const { screenToFlowPosition } = useReactFlow();
  
  // Canvas context menu state
  const [canvasMenu, setCanvasMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    flowX: number;
    flowY: number;
  }>({
    visible: false,
    x: 0,
    y: 0,
    flowX: 0,
    flowY: 0,
  });

  // Calculate pricing data from current nodes
  const pricingData = useMemo(() => {
    const hotelNodes = nodes.filter(n => n.type === 'hotel');
    const poiNodes = nodes.filter(n => n.type === 'poi');
    const customPlaceNodes = nodes.filter(n => n.type === 'customPlace');
    
    const hotelNode = hotelNodes[0];
    const hotelTier = hotelNode?.data?.tier || 'Mid-range';
    
    // Use actual hotel price if available, otherwise fall back to tier mapping
    let hotelPricePerNight = hotelNode?.data?.pricePerNight;
    
    if (!hotelPricePerNight) {
      // Map hotel tier to default price per night
      const tierPrices: Record<string, number> = {
        'Budget': 1500,
        'Mid-range': 3500,
        'Premium': 8500,
        'किफायती': 1500,
        'मध्य-श्रेणी': 3500,
        'प्रीमियम': 8500,
      };
      hotelPricePerNight = tierPrices[hotelTier] || 3500;
    }
    
    const numberOfPOIs = poiNodes.length;
    
    // Calculate total cost from custom places
    const customPlacesTotalCost = customPlaceNodes.reduce((total, node) => {
      return total + (node.data?.estimatedCost || 0);
    }, 0);
    
    return {
      hotelTier,
      hotelPricePerNight,
      numberOfNights: 4,
      numberOfPOIs,
      flightCost: 18500,
      customPlacesTotalCost,
      numberOfCustomPlaces: customPlaceNodes.length,
    };
  }, [nodes]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleRemoveNode = (nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    onNodeRemove?.(nodeId);
    console.log('Node removed:', nodeId);
  };

  const handleChangeTier = (nodeId: string) => {
    const tiers = ['Budget', 'Mid-range', 'Premium'];
    const tierPrices: Record<string, number> = {
      'Budget': 1500,
      'Mid-range': 3500,
      'Premium': 8500,
    };
    const currentNode = nodes.find(n => n.id === nodeId);
    if (currentNode?.data?.tier) {
      const currentIndex = tiers.indexOf(currentNode.data.tier);
      const newTier = tiers[(currentIndex + 1) % tiers.length];
      const newPricePerNight = tierPrices[newTier];
      
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId ? { 
            ...n, 
            data: { 
              ...n.data, 
              tier: newTier,
              pricePerNight: newPricePerNight
            } 
          } : n
        )
      );
      onHotelTierChange?.(nodeId, newTier);
      console.log('Hotel tier changed:', nodeId, newTier);
    }
  };

  const handleChangeHotel = (nodeId: string, hotel: Hotel) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId ? { 
          ...n, 
          data: { 
            ...n.data, 
            label: hotel.name, 
            tier: hotel.tier,
            pricePerNight: hotel.pricePerNight 
          } 
        } : n
      )
    );
    onHotelChange?.(nodeId, hotel);
    console.log('Hotel changed:', nodeId, hotel);
  };

  const handleEditPlace = (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node && node.type === 'customPlace') {
      setEditingPlaceId(nodeId);
      setNewPlace({
        name: node.data.label || '',
        category: node.data.category || 'attraction',
        estimatedCost: node.data.estimatedCost || 0,
      });
      setShowAddPlaceDialog(true);
    }
  };

  const handleSavePlace = () => {
    if (!newPlace.name.trim()) {
      return;
    }

    if (editingPlaceId) {
      // Update existing place
      setNodes((nds) =>
        nds.map((n) =>
          n.id === editingPlaceId
            ? {
                ...n,
                data: {
                  ...n.data,
                  label: newPlace.name,
                  category: newPlace.category,
                  estimatedCost: newPlace.estimatedCost,
                },
              }
            : n
        )
      );
      console.log('Custom place updated:', editingPlaceId);
    } else {
      // Add new place
      const newNodeId = `custom-${Date.now()}`;
      const position = canvasMenu.visible 
        ? { x: canvasMenu.flowX, y: canvasMenu.flowY }
        : { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 };
        
      const newNode: Node = {
        id: newNodeId,
        type: 'customPlace',
        position,
        data: {
          id: newNodeId,
          label: newPlace.name,
          category: newPlace.category,
          estimatedCost: newPlace.estimatedCost,
          onRemove: handleRemoveNode,
          onEdit: handleEditPlace,
        },
      };

      setNodes((nds) => [...nds, newNode]);
      console.log('Custom place added:', newNode);
    }

    // Reset form
    setNewPlace({
      name: '',
      category: 'attraction',
      estimatedCost: 0,
    });
    setEditingPlaceId(null);
    setShowAddPlaceDialog(false);
    setCanvasMenu({ visible: false, x: 0, y: 0, flowX: 0, flowY: 0 });
  };

  // Handle canvas right-click
  const handlePaneContextMenu = useCallback((event: React.MouseEvent) => {
    event.preventDefault();
    
    // Calculate position relative to the viewport for menu display
    const x = event.clientX;
    const y = event.clientY;
    
    // Use React Flow's screenToFlowPosition to get accurate flow coordinates
    // This accounts for pan and zoom transformations
    const flowPosition = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });
    
    setCanvasMenu({
      visible: true,
      x,
      y,
      flowX: flowPosition.x,
      flowY: flowPosition.y,
    });
  }, [screenToFlowPosition]);

  // Close canvas context menu
  const handleCloseCanvasMenu = useCallback(() => {
    setCanvasMenu({ visible: false, x: 0, y: 0, flowX: 0, flowY: 0 });
  }, []);

  // Handle adding stop from canvas menu
  const handleAddStopFromCanvas = useCallback(() => {
    setShowAddPlaceDialog(true);
  }, []);

  // Mobile responsiveness: detect screen size
  const [isMobile, setIsMobile] = useState(false);
  const [showListView, setShowListView] = useState(false);
  const [isPricingPanelCollapsed, setIsPricingPanelCollapsed] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setShowListView(mobile); // Default to list view on mobile
      setIsPricingPanelCollapsed(mobile); // Auto-collapse on mobile
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Enhance nodes with callbacks
  const enhancedNodes = nodes.map(node => ({
    ...node,
    data: {
      ...node.data,
      onRemove: handleRemoveNode,
      onChangeTier: handleChangeTier,
      onChangeHotel: handleChangeHotel,
      onEdit: node.type === 'customPlace' ? handleEditPlace : node.data.onEdit,
      id: node.id,
    },
  }));

  // Simple list view for mobile
  const renderListView = () => {
    const cityNodes = nodes.filter(n => n.type === 'cityGroup');
    const hotelNodes = nodes.filter(n => n.type === 'hotel');
    const poiNodes = nodes.filter(n => n.type === 'poi');
    const customPlaces = nodes.filter(n => n.type === 'customPlace');

    return (
      <div className="space-y-4 p-4 h-[700px] overflow-y-auto" data-testid="list-view">
        {/* Cities */}
        {cityNodes.map(city => (
          <Card key={city.id} className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Navigation className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{city.data.label}</h3>
                <p className="text-xs text-muted-foreground">{city.data.type}</p>
              </div>
            </div>

            {/* Hotels in this city */}
            {hotelNodes.filter(h => h.parentNode === city.id).length > 0 && (
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Hotel className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-semibold">Accommodation</h4>
                </div>
                <div className="space-y-2">
                  {hotelNodes.filter(h => h.parentNode === city.id).map(hotel => (
                    <div key={hotel.id} className="p-2 bg-muted/50 rounded-lg">
                      <p className="text-sm font-medium">{hotel.data.label}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {hotel.data.tier}
                        </Badge>
                        {hotel.data.pricePerNight && (
                          <span className="text-xs text-muted-foreground">
                            ₹{hotel.data.pricePerNight}/night
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* POIs in this city */}
            {poiNodes.filter(p => p.parentNode === city.id).length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Landmark className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-semibold">Places to Visit</h4>
                </div>
                <div className="space-y-2">
                  {poiNodes.filter(p => p.parentNode === city.id).map(poi => (
                    <div key={poi.id} className="p-2 bg-muted/50 rounded-lg">
                      <p className="text-sm font-medium">{poi.data.label}</p>
                      {poi.data.duration && (
                        <p className="text-xs text-muted-foreground">
                          {poi.data.duration} min
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}

        {/* Custom Places */}
        {customPlaces.length > 0 && (
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold">Custom Places</h3>
            </div>
            <div className="space-y-2">
              {customPlaces.map(place => (
                <div key={place.id} className="p-2 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium">{place.data.label || place.data.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {place.data.category}
                    </Badge>
                    {place.data.estimatedCost > 0 && (
                      <span className="text-xs text-primary">
                        ₹{place.data.estimatedCost.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Pricing Summary */}
        <DynamicPricingPanel
          hotelTier={pricingData.hotelTier}
          hotelPricePerNight={pricingData.hotelPricePerNight}
          numberOfNights={pricingData.numberOfNights}
          numberOfPOIs={pricingData.numberOfPOIs}
          flightCost={pricingData.flightCost}
          customPlacesTotalCost={pricingData.customPlacesTotalCost}
          numberOfCustomPlaces={pricingData.numberOfCustomPlaces}
          lang={lang}
        />
      </div>
    );
  };

  return (
    <div className="relative" data-testid="container-map">
      {/* View Toggle Button (desktop only) */}
      {!isMobile && (
        <Button
          variant="outline"
          size="sm"
          className="absolute top-4 left-4 z-30 bg-card/95 backdrop-blur-sm"
          onClick={() => setShowListView(!showListView)}
          data-testid="button-toggle-view"
        >
          {showListView ? (
            <>
              <Grid className="w-4 h-4 mr-2" />
              Map View
            </>
          ) : (
            <>
              <List className="w-4 h-4 mr-2" />
              List View
            </>
          )}
        </Button>
      )}

      <Card className="rounded-3xl overflow-hidden h-[700px] border-2 shadow-2xl" data-testid="card-flow-map">
        {showListView ? renderListView() : (
          <ReactFlow
            nodes={enhancedNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onPaneContextMenu={handlePaneContextMenu}
            onPaneClick={handleCloseCanvasMenu}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            className="bg-gradient-to-br from-muted/30 to-muted/10"
            defaultEdgeOptions={{
              type: 'animated',
              markerEnd: {
                type: MarkerType.ArrowClosed,
                color: 'hsl(var(--primary))',
                width: 25,
                height: 25,
              },
            }}
            minZoom={0.3}
            maxZoom={1.5}
            proOptions={{ hideAttribution: true }}
          >
            <Background 
              gap={20} 
              size={2} 
              color="hsl(var(--border))" 
              className="opacity-30"
            />
            <Controls className="bg-card/95 border-2 border-border rounded-xl shadow-xl backdrop-blur-sm" />
            <MiniMap 
              className="bg-card/95 border-2 border-border rounded-xl shadow-xl backdrop-blur-sm" 
              nodeColor="#6B5BFF"
              maskColor="rgba(0, 0, 0, 0.1)"
            />
          </ReactFlow>
        )}
      </Card>

      {/* Collapsible Pricing Panel - Slides from right side (only in map view) */}
      {!showListView && (
        <>
          {/* Toggle Button */}
          <Button
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 z-30 bg-card/95 backdrop-blur-sm shadow-lg hover:scale-105 transition-transform"
            onClick={() => setIsPricingPanelCollapsed(!isPricingPanelCollapsed)}
            data-testid="button-toggle-pricing"
          >
            {isPricingPanelCollapsed ? (
              <>
                <IndianRupee className="w-4 h-4 mr-1" />
                View Pricing
              </>
            ) : (
              <>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </Button>

          {/* Animated Pricing Panel */}
          <AnimatePresence>
            {!isPricingPanelCollapsed && (
              <motion.div
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="absolute top-16 right-4 w-80 max-h-[600px] overflow-y-auto z-20"
              >
                <DynamicPricingPanel
                  hotelTier={pricingData.hotelTier}
                  hotelPricePerNight={pricingData.hotelPricePerNight}
                  numberOfNights={pricingData.numberOfNights}
                  numberOfPOIs={pricingData.numberOfPOIs}
                  flightCost={pricingData.flightCost}
                  customPlacesTotalCost={pricingData.customPlacesTotalCost}
                  numberOfCustomPlaces={pricingData.numberOfCustomPlaces}
                  lang={lang}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Floating Action Button to Add Places (only in map view) */}
      {!showListView && (
        <Button
          size="lg"
          className="absolute bottom-6 left-6 rounded-full shadow-2xl z-20 hover:scale-105 transition-transform"
          onClick={() => setShowAddPlaceDialog(true)}
          data-testid="button-add-place"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Place
        </Button>
      )}

      {/* Add/Edit Place Dialog */}
      <Dialog 
        open={showAddPlaceDialog} 
        onOpenChange={(open) => {
          setShowAddPlaceDialog(open);
          if (!open) {
            setEditingPlaceId(null);
            setNewPlace({ name: '', category: 'attraction', estimatedCost: 0 });
          }
        }}
      >
        <DialogContent className="sm:max-w-[425px]" data-testid="dialog-add-place">
          <DialogHeader>
            <DialogTitle>{editingPlaceId ? 'Edit Place' : 'Add Custom Place'}</DialogTitle>
            <DialogDescription>
              {editingPlaceId 
                ? 'Update the details of your custom place.' 
                : 'Add a new place to your trip itinerary. You can connect it to other places on the map.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="place-name">Place Name</Label>
              <Input
                id="place-name"
                placeholder="e.g., Local Market, Viewpoint"
                value={newPlace.name}
                onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })}
                data-testid="input-place-name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={newPlace.category}
                onValueChange={(value) => setNewPlace({ ...newPlace, category: value })}
              >
                <SelectTrigger id="category" data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="attraction">Attraction</SelectItem>
                  <SelectItem value="restaurant">Restaurant</SelectItem>
                  <SelectItem value="shopping">Shopping</SelectItem>
                  <SelectItem value="activity">Activity</SelectItem>
                  <SelectItem value="transport">Transport</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cost">Estimated Cost (₹)</Label>
              <Input
                id="cost"
                type="number"
                min="0"
                placeholder="0"
                value={newPlace.estimatedCost || ''}
                onChange={(e) => setNewPlace({ ...newPlace, estimatedCost: parseInt(e.target.value) || 0 })}
                data-testid="input-cost"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddPlaceDialog(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSavePlace}
              disabled={!newPlace.name.trim()}
              data-testid="button-save-place"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {editingPlaceId ? 'Update Place' : 'Add Place'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Canvas Context Menu */}
      {canvasMenu.visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="fixed bg-card border-2 border-border rounded-xl shadow-2xl py-2 min-w-[200px] z-50"
          style={{
            left: `${canvasMenu.x}px`,
            top: `${canvasMenu.y}px`,
          }}
          data-testid="canvas-context-menu"
        >
          <button
            className="w-full px-4 py-2.5 text-left text-sm hover-elevate active-elevate-2 flex items-center gap-3 transition-colors"
            onClick={() => {
              handleAddStopFromCanvas();
              handleCloseCanvasMenu();
            }}
            data-testid="menu-add-custom-place"
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-medium">Add Custom Place</span>
          </button>
          
          <div className="h-px bg-border my-1 mx-2" />
          
          <button
            className="w-full px-4 py-2.5 text-left text-sm hover-elevate active-elevate-2 flex items-center gap-3 transition-colors opacity-50 cursor-not-allowed"
            disabled
            data-testid="menu-add-hotel"
          >
            <Hotel className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-muted-foreground">Add Hotel Stop</span>
            <span className="ml-auto text-xs text-muted-foreground">(Coming Soon)</span>
          </button>
          
          <button
            className="w-full px-4 py-2.5 text-left text-sm hover-elevate active-elevate-2 flex items-center gap-3 transition-colors opacity-50 cursor-not-allowed"
            disabled
            data-testid="menu-add-poi"
          >
            <Landmark className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-muted-foreground">Add POI Stop</span>
            <span className="ml-auto text-xs text-muted-foreground">(Coming Soon)</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}

// Wrapper component with ReactFlowProvider
export function TripFlowMap(props: TripFlowMapProps) {
  return (
    <ReactFlowProvider>
      <TripFlowMapInner {...props} />
    </ReactFlowProvider>
  );
}
