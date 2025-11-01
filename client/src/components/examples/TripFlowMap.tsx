import { TripFlowMap } from '../TripFlowMap';
import type { Node, Edge } from 'reactflow';

export default function TripFlowMapExample() {
  const mockNodes: Node[] = [
    {
      id: 'chandigarh',
      type: 'cityGroup',
      position: { x: 50, y: 100 },
      data: { 
        label: 'Chandigarh', 
        type: 'Origin',
        description: 'Starting point'
      },
      style: { zIndex: 1, width: 400 },
    },
    {
      id: 'coorg',
      type: 'cityGroup',
      position: { x: 600, y: 80 },
      data: { 
        label: 'Coorg', 
        type: 'Destination',
        description: '4 nights, 3 days'
      },
      style: { zIndex: 1, width: 580 },
    },
    {
      id: 'hotel-coorg',
      type: 'hotel',
      position: { x: 24, y: 120 },
      data: { label: 'Coorg Valley Resort', tier: 'Mid-range' },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-abbey',
      type: 'poi',
      position: { x: 280, y: 120 },
      data: { label: 'Abbey Falls', duration: 90 },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-raja',
      type: 'poi',
      position: { x: 280, y: 180 },
      data: { label: 'Raja Seat', duration: 60 },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-coffee',
      type: 'poi',
      position: { x: 280, y: 240 },
      data: { label: 'Coffee Plantation', duration: 120 },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
  ];

  const mockEdges: Edge[] = [
    { 
      id: 'e-chandigarh-coorg', 
      source: 'chandigarh', 
      target: 'coorg',
      sourceHandle: 'right',
      targetHandle: 'left',
      animated: true,
      label: 'Flight • 2h 15m',
      labelStyle: { 
        fill: 'hsl(var(--foreground))', 
        fontSize: 12, 
        fontWeight: 600,
      },
      labelBgStyle: { 
        fill: 'hsl(var(--card))', 
        stroke: 'hsl(var(--border))',
        strokeWidth: 1,
      },
      labelBgPadding: [8, 6] as [number, number],
      labelBgBorderRadius: 8,
    },
  ];

  return (
    <div className="p-8 bg-background">
      <div className="mb-4 text-center">
        <h3 className="text-lg font-semibold mb-2">Interactive Trip Flow Map</h3>
        <p className="text-sm text-muted-foreground">
          Drag POIs and hotels within city boundaries. Right-click for options.
        </p>
      </div>
      <TripFlowMap
        initialNodes={mockNodes}
        initialEdges={mockEdges}
        onNodeRemove={(id) => console.log('Remove node:', id)}
        onHotelTierChange={(id, tier) => console.log('Change tier:', id, tier)}
        onHotelChange={(id, hotel) => console.log('Change hotel:', id, hotel)}
        onAddStop={(source, target) => console.log('Add stop between:', source, target)}
      />
    </div>
  );
}
