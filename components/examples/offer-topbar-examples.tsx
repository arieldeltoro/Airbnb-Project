"use client";

import React from "react";
import { OfferTopBar } from "@/components/ui/offer-topbar";

export default function OfferTopBarExamples() {
  const handleActionClick = () => {
    alert("¡Oferta aprovechada!");
  };

  const handleClose = () => {
    console.log("TopBar cerrado");
  };

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-bold text-center mb-6">
        Ejemplos de TopBar para Ofertas
      </h2>

      {/* Ejemplo 1: Oferta urgente con descuento y límite */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">1. Oferta Urgente con Descuento</h3>
        <OfferTopBar
          variant="urgent"
          animation="pulse"
          offerText="para las primeras 10 personas"
          discountPercentage={40}
          limitQuantity={10}
          timeLeft={3600} // 1 hora
          actionText="¡Comprar ahora!"
          onActionClick={handleActionClick}
          onClose={handleClose}
          showUrgencyIcon={true}
        />
      </div>

      {/* Ejemplo 2: Oferta flash sin límite de tiempo */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">2. Oferta Flash</h3>
        <OfferTopBar
          variant="flash"
          animation="flash"
          offerText="¡Flash Sale en todos los productos!"
          discountPercentage={25}
          actionText="Ver ofertas"
          onActionClick={handleActionClick}
          onClose={handleClose}
          closeable={false}
        />
      </div>

      {/* Ejemplo 3: Oferta limitada con cantidad */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">3. Oferta Limitada</h3>
        <OfferTopBar
          variant="limited"
          offerText="en productos seleccionados"
          discountPercentage={60}
          limitQuantity={5}
          actionText="¡Aprovecha!"
          onActionClick={handleActionClick}
          onClose={handleClose}
        />
      </div>

      {/* Ejemplo 4: Oferta especial con cuenta regresiva */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">4. Oferta Especial con Countdown</h3>
        <OfferTopBar
          variant="special"
          animation="bounce"
          offerText="¡Oferta especial del día!"
          discountPercentage={35}
          timeLeft={7200} // 2 horas
          actionText="Obtener descuento"
          onActionClick={handleActionClick}
          onClose={handleClose}
        />
      </div>

      {/* Ejemplo 5: Oferta simple sin botón */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">5. Oferta Simple</h3>
        <OfferTopBar
          variant="urgent"
          offerText="¡Envío gratis en compras mayores a $50!"
          onClose={handleClose}
          showUrgencyIcon={false}
        />
      </div>

      {/* Ejemplo 6: Oferta con texto personalizado */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">6. Oferta Personalizada</h3>
        <OfferTopBar
          variant="limited"
          offerText="¡Última oportunidad! 50% OFF en membresías anuales"
          limitQuantity={3}
          timeLeft={1800} // 30 minutos
          actionText="Suscribirme"
          onActionClick={handleActionClick}
          onClose={handleClose}
        />
      </div>
    </div>
  );
}
