import { Bike, Bus, Car, CarFront, Truck } from 'lucide-react';

export default function VehicleIcon({ type, size = 20 }: { type: string; size?: number }) {
    switch (type) {
        case 'SUV':
            return <CarFront size={size} />;
        case 'Pickup':
            return <Truck size={size} />;
        case 'Van':
            return <Bus size={size} />;
        case 'Motorcycle':
            return <Bike size={size} />;
        default:
            return <Car size={size} />;
    }
}