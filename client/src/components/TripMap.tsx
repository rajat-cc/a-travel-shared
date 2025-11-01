import { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Hotel, MapPin, Plus } from 'lucide-react';

interface CityGroupNodeData {
  cityName: string;
  isOrigin: boolean;
}

interface HotelNodeData {
  name: string;
  tier: 'budget' | 'mid' | 'premium';
  nightlyRate: number;
}

interface PoiNodeData {
  name: string;
  duration: number;
}

function CityGroupNode({ data }: NodeProps<Node<CityGroupNodeData>>) {
  const nodeData = data as unknown as CityGroupNodeData;
  return (
    <div
      className={`rounded-2xl p-6 min-w-[300px] ${
        nodeData.isOrigin
          ? 'border-2 border-primary bg-primary/5'
          : 'border-2 border-dashed border-border bg-card'
      }`}
      data-testid={`citygroup-${nodeData.cityName}`}
    >
      <div className="text-sm font-bold uppercase tracking-wide mb-4">{nodeData.cityName}</div>
    </div>
  );
}

function HotelNode({ data }: NodeProps<Node<HotelNodeData>>) {
  const nodeData = data as unknown as HotelNodeData;
  const tierColors: Record<string, string> = {
    budget: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    mid: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    premium: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  };

  return (
    <div className="rounded-lg bg-card border-2 border-card-border p-3 w-36 shadow-sm">
      <div className="flex items-start gap-2 mb-2">
        <Hotel className="h-4 w-4 mt-0.5 flex-shrink-0" />
        <div className="text-xs font-semibold truncate flex-1">{nodeData.name}</div>
      </div>
      <Badge variant="outline" className={`${tierColors[nodeData.tier]} text-xs`}>
        {nodeData.tier}
      </Badge>
      <div className="font-mono text-xs font-semibold mt-1 tabular-nums">
        ₹{nodeData.nightlyRate.toLocaleString()}
      </div>
    </div>
  );
}

function PoiNode({ data }: NodeProps<Node<PoiNodeData>>) {
  const nodeData = data as unknown as PoiNodeData;
  return (
    <div className="rounded-full bg-accent border border-accent-border px-4 py-2 w-28 shadow-sm">
      <div className="flex items-center gap-1.5">
        <MapPin className="h-3 w-3 flex-shrink-0" />
        <div className="text-xs truncate flex-1">{nodeData.name}</div>
      </div>
      <div className="text-2xs text-muted-foreground mt-0.5">{nodeData.duration}min</div>
    </div>
  );
}

const nodeTypes = {
  cityGroup: CityGroupNode,
  hotel: HotelNode,
  poi: PoiNode,
};

interface TripMapProps {
  onInsertStop: (edgeId: string) => void;
  onRemovePoi: (poiId: string) => void;
  onChangeHotelTier: (hotelId: string) => void;
}

export default function TripMap({ onInsertStop, onRemovePoi, onChangeHotelTier }: TripMapProps) {
  //todo: remove mock functionality
  const initialNodes: Node[] = [
    {
      id: 'chandigarh-group',
      type: 'cityGroup',
      position: { x: 50, y: 100 },
      data: { cityName: 'Chandigarh', isOrigin: true },
      style: { width: 300, height: 250 },
    },
    {
      id: 'coorg-group',
      type: 'cityGroup',
      position: { x: 500, y: 100 },
      data: { cityName: 'Coorg', isOrigin: false },
      style: { width: 300, height: 250 },
    },
    {
      id: 'coorg-hotel',
      type: 'hotel',
      position: { x: 520, y: 150 },
      data: { name: 'Green Valley Resort', tier: 'mid', nightlyRate: 2850 },
      parentId: 'coorg-group',
      extent: 'parent' as const,
    },
    {
      id: 'coorg-poi-1',
      type: 'poi',
      position: { x: 680, y: 150 },
      data: { name: 'Abbey Falls', duration: 90 },
      parentId: 'coorg-group',
      extent: 'parent' as const,
    },
    {
      id: 'coorg-poi-2',
      type: 'poi',
      position: { x: 520, y: 220 },
      data: { name: 'Raja Seat', duration: 60 },
      parentId: 'coorg-group',
      extent: 'parent' as const,
    },
    {
      id: 'coorg-poi-3',
      type: 'poi',
      position: { x: 680, y: 220 },
      data: { name: 'Coffee Plantation', duration: 120 },
      parentId: 'coorg-group',
      extent: 'parent' as const,
    },
  ];

  const initialEdges: Edge[] = [
    {
      id: 'chandigarh-coorg',
      source: 'chandigarh-group',
      target: 'coorg-group',
      type: 'default',
      animated: false,
      style: { strokeDasharray: '6,6', strokeWidth: 2 },
      label: (
        <div className="bg-card rounded-md px-3 py-1.5 border shadow-sm flex items-center gap-2 text-xs">
          <span>Flight</span>
          <span className="text-muted-foreground">3h 20m</span>
          <span className="font-mono font-semibold">₹15,675</span>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6 -mr-2"
            onClick={() => onInsertStop('chandigarh-coorg')}
            data-testid="button-insert-stop"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      ),
      labelStyle: { fill: 'transparent' },
      labelBgPadding: [0, 0] as [number, number],
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-[600px] rounded-xl border-2 border-border bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.5}
        maxZoom={1.5}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
