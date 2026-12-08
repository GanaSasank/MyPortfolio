import Image, { type StaticImageData } from 'next/image';
import type { Vehicle } from '@/data/portfolio';
import car1 from '@/components/Cars/1.jpg';
import car2 from '@/components/Cars/2.jpg';
import car3 from '@/components/Cars/3.jpeg';

const photos: Record<Vehicle['id'], StaticImageData> = {
  about: car1,
  experience: car2,
  projects: car3,
};

export default function VehiclePhoto({ vehicle, className, alt = '' }: { vehicle: Vehicle; className: string; alt?: string }) {
  return <Image src={photos[vehicle.id]} alt={alt} fill unoptimized sizes="100vw" className={className} />;
}
