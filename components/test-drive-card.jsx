"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar, Car, Clock, User, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";


const formatTime = (timeString) => {
  try {
    return format(parseISO(`2022-01-01T${timeString}`), "h:mm a", { locale: es });
  } catch (error) {
    return timeString;
  }
};


const getStatusBadge = (status) => {
  switch (status) {
    case "PENDING":
      return <Badge className="bg-amber-100 text-amber-800">Pendiente</Badge>;
    case "CONFIRMED":
      return <Badge className="bg-slate-100 text-[#0F2942]">Confirmada</Badge>;
    case "COMPLETED":
      return <Badge className="bg-slate-100 text-[#0F2942]">Completada</Badge>;
    case "CANCELLED":
      return <Badge className="bg-gray-100 text-gray-800">Cancelada</Badge>;
    case "NO_SHOW":
      return <Badge className="bg-red-100 text-red-800">No asistió</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export function TestDriveCard({
  booking,
  onCancel,
  showActions = true,
  isPast = false,
  isAdmin = false,
  isCancelling = false,
  renderStatusSelector = () => null,
}) {
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const car = booking?.car;
  const carImages = Array.isArray(car?.images) ? car.images : [];
  const firstCarImage = carImages.find((image) => typeof image === "string" && image.length > 0);
  const [imageSrc, setImageSrc] = useState(firstCarImage || "/autos-metepec.png");
  const handleCancel = async () => {
    if (!onCancel) return;

    await onCancel(booking.id);
    setCancelDialogOpen(false);
  };

  return (
    <>
      <Card
        className={`overflow-hidden shadow-lg border border-gray-200 rounded-xl bg-white transition-transform duration-200 hover:scale-[1.01] hover:shadow-xl ${
          isPast ? "opacity-80 hover:opacity-100 transition-opacity" : ""
        }`}
      >
        <div className="flex flex-col sm:flex-row">
          <div className="sm:w-1/4 relative h-40 sm:h-auto bg-gray-100">
            {firstCarImage ? (
              <div className="relative w-full h-full">
                <Image
                  src={imageSrc}
                  alt={car ? `${car.make} ${car.model}` : "Auto"}
                  fill
                  className="object-cover rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none border-b border-gray-200"
                  onError={() => setImageSrc('/autos-metepec.png')}
                />
              </div>
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none border-b border-gray-200">
                <Car className="h-12 w-12 text-gray-400" />
              </div>
            )}
            <div className="absolute top-2 right-2 sm:hidden">
              {getStatusBadge(booking.status)}
            </div>
          </div>

          <div className="p-6 sm:w-1/2 sm:flex-1 flex flex-col justify-between">
            <div className="hidden sm:block mb-3">
              {getStatusBadge(booking.status)}
            </div>

            <h3 className="text-xl font-semibold mb-2 text-gray-900 tracking-tight">
              {car
                ? `${car.year} ${car.make} ${car.model}`
                : "Vehículo no disponible"}
            </h3>
            {renderStatusSelector()}

            <div className="space-y-2 my-3">
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="h-4 w-4 mr-2" />
                {format(new Date(booking.bookingDate), "EEEE d 'de' MMMM 'de' yyyy", { locale: es })}
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Clock className="h-4 w-4 mr-2" />
                {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
              </div>

              {/* Show customer info in admin view */}
              {isAdmin && booking.user && (
                <div className="flex items-center text-gray-500 text-sm">
                  <User className="h-4 w-4 mr-2" />
                  {booking.user.name || booking.user.email}
                </div>
              )}
            </div>
          </div>

          {showActions && (
            <div className="p-6 border-t sm:border-t-0 sm:border-l sm:w-1/4 sm:flex sm:flex-col sm:justify-center sm:items-center sm:space-y-3 bg-gray-50">
              {booking.notes && (
                <div className="bg-gray-100 p-3 rounded-lg text-sm w-full mb-3 border border-gray-200">
                  <p className="font-medium text-gray-800 mb-1">Notas:</p>
                  <p className="text-gray-600">{booking.notes}</p>
                </div>
              )}

              <Button
                variant="outline"
                size="sm"
                className="w-full my-2 sm:mb-0 font-medium border-gray-300 hover:bg-gray-100"
                asChild
              >
                <Link
                  href={`/cars/${booking.carId}`}
                  className="flex items-center justify-center"
                >
                  Ver auto
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {(booking.status === "PENDING" ||
                booking.status === "CONFIRMED") && (
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full cursor-pointer mt-2 font-medium"
                  onClick={() => setCancelDialogOpen(true)}
                  disabled={isCancelling}
                >
                  {isCancelling ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Cancelar"
                  )}
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      
      {onCancel && (
        <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancelar prueba de manejo</DialogTitle>
              <DialogDescription>
                ¿Seguro que quieres cancelar la prueba de manejo del auto{" "}
                {car
                  ? `${car.year} ${car.make} ${car.model}`
                  : "seleccionado"}
                ? Esta
                acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Fecha:</span>
                  <span>
                    {format(
                      new Date(booking.bookingDate),
                      "EEEE d 'de' MMMM 'de' yyyy",
                      { locale: es }
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Horario:</span>
                  <span>
                    {formatTime(booking.startTime)} -{" "}
                    {formatTime(booking.endTime)}
                  </span>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setCancelDialogOpen(false)}
                disabled={isCancelling}
              >
                Mantener reservación
              </Button>
              <Button
                variant="destructive"
                onClick={handleCancel}
                disabled={isCancelling}
              >
                {isCancelling ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  "Cancelar reservación"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}