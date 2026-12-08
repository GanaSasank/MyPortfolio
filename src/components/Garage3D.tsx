'use client';

import VehiclePhoto from '@/components/VehiclePhoto';
import { vehicles, type Vehicle } from '@/data/portfolio';

type Props = {
  selected: Vehicle['id'];
  mode: 'day' | 'night';
  cabinAmbient: boolean;
  headlights: boolean;
  onCabinAmbientChange: (enabled: boolean) => void;
  onHeadlightsChange: (enabled: boolean) => void;
  onSelect: (id: Vehicle['id']) => void;
};

export default function Garage3D({ selected, mode, cabinAmbient, headlights, onCabinAmbientChange, onHeadlightsChange, onSelect }: Props) {
  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === selected) ?? vehicles[0];
  return <div className="garage-3d is-fallback" role="group" aria-label="Interactive garage vehicle bay">
    <div className={`garage-3d-fallback ${mode} vehicle-${selectedVehicle.id} ${cabinAmbient ? 'cabin-on' : 'cabin-off'} ${headlights ? 'headlights-on' : 'headlights-off'}`}>
      <div className="fallback-lights" aria-hidden="true" />
      <div className={`fallback-car car-${selectedVehicle.model}`} key={selectedVehicle.id}>
        <VehiclePhoto vehicle={selectedVehicle} className="vehicle-photo garage-car-photo" alt={`${selectedVehicle.name} car`} />
      </div>
      <div className="vehicle-light-beams" aria-hidden="true" />
    </div>
    <div className="garage-3d-label">
      <span>LIVE VEHICLE BAY</span>
      <b>{selectedVehicle.name}</b>
      <small>{cabinAmbient ? 'CABIN AMBIENT ACTIVE' : 'CABIN AMBIENT OFF'} · {headlights ? 'HEADLIGHTS ON' : 'HEADLIGHTS OFF'}</small>
    </div>
    <div className="garage-3d-light-controls" role="group" aria-label="Manual lighting overrides">
      <button type="button" onClick={() => onCabinAmbientChange(!cabinAmbient)} aria-pressed={cabinAmbient}>CABIN / {cabinAmbient ? 'ON' : 'OFF'}</button>
      <button type="button" onClick={() => onHeadlightsChange(!headlights)} aria-pressed={headlights}>HEADLIGHTS / {headlights ? 'ON' : 'OFF'}</button>
    </div>
    <div className="garage-3d-select" role="group" aria-label="Select garage vehicle">
      {vehicles.map((vehicle, index) => <button key={vehicle.id} type="button" className={selected === vehicle.id ? 'selected' : ''} onClick={() => onSelect(vehicle.id)} aria-pressed={selected === vehicle.id}>
        <span>0{index + 1}</span>{vehicle.model === 'formula' ? 'FORMULA' : vehicle.model === 'hypercar' ? 'HYPERCAR' : 'GT SUPERCAR'}
      </button>)}
    </div>
  </div>;
}
