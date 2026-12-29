"use client";

import React from 'react'
import { Card, CardContent } from './ui/card'
import Image from 'next/image'
import { Button } from './ui/button'
import { CarIcon, Heart, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Badge } from './ui/badge';
import { useRouter } from 'next/navigation';
import useFetch from '@/hooks/use-fetch';
import { toggleSavedCar } from '@/actions/car-listing';
import { authClient } from '@/lib/auth-client';
import { toast } from 'sonner';
import { formatCurrency, formatVehicleValue } from '@/lib/helper';

const CarCard = ({ car }) => {
  const [isSaved, setIsSaved] = useState(car.wishlisted);
  const [imageSrc, setImageSrc] = useState(() => {
    // Ensure images is an array and has valid content
    if (Array.isArray(car.images) && car.images.length > 0) {
      const firstImage = car.images[0];
      if (typeof firstImage === 'string' && firstImage.trim()) {
        return firstImage;
      }
    }
    return '/autos-metepec.png';
  });
  const [imageError, setImageError] = useState(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const isSignedIn = Boolean(session?.user);

    const {
    loading: isToggling,
    fn: toggleSavedCarFn,
    data: toggleResult,
    error: toggleError,
  } = useFetch(toggleSavedCar);

  
  useEffect(() => {
    if (toggleResult?.success && toggleResult.saved !== isSaved) {
      setIsSaved(toggleResult.saved);
      toast.success(toggleResult.message);
    }
  }, [toggleResult, isSaved]);


  useEffect(() =>{
    if (toggleError){
      toast.error("No se pudieron actualizar los favoritos.")
    }
  })

  const handleToggleSave = async (e) => {
    e.preventDefault();

    if (!isSignedIn) {
      toast.error("Inicia sesión para guardar autos.");
      router.push("/sign-in");
      return;
    }

    if (isToggling) return;

    const result = await toggleSavedCarFn(car.id);
  }

  return <Card className="overflow-hidden shadow-xl border border-slate-200 rounded-2xl bg-white transition group hover:scale-[1.015] hover:shadow-2xl">
    <div className='relative h-52'>
      {imageSrc && !imageError ? (
        <div className="relative w-full h-full">
          <Image
            src={imageSrc}
            alt={`${car.make} ${car.model}`}
            fill
            className="object-cover group-hover:scale-110 transition duration-500 rounded-t-2xl"
            onError={() => {
              setImageError(true);
              setImageSrc('/autos-metepec.png');
            }}
          />
        </div>
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-t-2xl">
          <CarIcon className="h-14 w-14 text-gray-300" />
        </div>
      )}

        <Button variant="ghost" size="icon" className={`absolute top-3 right-3 bg-white/90 rounded-full p-2 shadow-md border border-gray-100 transition-all ${
            isSaved
              ? "text-red-500 hover:text-red-600"
              : "text-gray-600 hover:text-gray-900"
        }`}
         onClick={handleToggleSave}
          >
            {isToggling? (
              <Loader2 className='h-4 w-4 animate-spin'/>
            ) :(
              
              <Heart className={isSaved ? "fill-current" : " "} size={22} /> 
            )}
                  
        </Button>
    </div>
    <CardContent className="p-5">
        <div className='flex flex-col mb-2'>
            <h3 className='text-xl font-bold line-clamp-1 text-gray-900'>{car.make} {car.model}</h3>
            <span className='text-2xl font-extrabold text-[#0F2942]'>{formatCurrency(car.price)}</span>
        </div>
        <div className="text-gray-600 mb-3 flex items-center text-base font-medium">
          <span>{car.year}</span>
          <span className="mx-2">•</span>
          <span className="capitalize">{formatVehicleValue(car.transmission)}</span>
          <span className="mx-2">•</span>
          <span className="capitalize">{formatVehicleValue(car.fuelType)}</span>
        </div>

         <div className="flex flex-wrap gap-2 mb-5">
          <Badge variant="outline" className="bg-gray-50 rounded-full px-3 py-1 text-gray-700 font-semibold shadow-sm">
            {formatVehicleValue(car.bodyType)}
          </Badge>
          <Badge variant="outline" className="bg-gray-50 rounded-full px-3 py-1 text-gray-700 font-semibold shadow-sm">
            {car.mileage.toLocaleString("es-MX")} km
          </Badge>
          <Badge variant="outline" className="bg-gray-50 rounded-full px-3 py-1 text-gray-700 font-semibold shadow-sm">
            {car.color}
          </Badge>
        </div>

        <div className="flex justify-between">
          <Button
            className="brand-cta flex-1 font-bold py-2 cursor-pointer rounded-xl shadow-md"
            onClick={() => {
              router.push(`/cars/${car.id}`);
            }}
          >
            Ver auto
          </Button>
        </div>
    </CardContent>
  </Card>
}

export default CarCard