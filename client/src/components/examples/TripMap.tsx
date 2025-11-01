import TripMap from '../TripMap';

export default function TripMapExample() {
  return (
    <div className="p-6">
      <TripMap
        onInsertStop={(edgeId) => console.log('Insert stop on edge:', edgeId)}
        onRemovePoi={(poiId) => console.log('Remove POI:', poiId)}
        onChangeHotelTier={(hotelId) => console.log('Change hotel tier:', hotelId)}
      />
    </div>
  );
}
