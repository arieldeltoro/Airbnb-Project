# OfferTopBar Component

Un componente TopBar para mostrar ofertas de última hora en React/Next.js con Tailwind CSS.

## Características

- ✨ **Múltiples variantes visuales**: urgent, limited, flash, special
- ⏰ **Cuenta regresiva automática** con formato inteligente
- 🎯 **Límite de cantidad** con badge visual
- 🎨 **Animaciones CSS** (pulse, bounce, flash)
- ❌ **Botón de cierre** opcional
- 📱 **Responsive** y accesible
- 🎨 **Gradientes atractivos** para cada variante

## Instalación

El componente ya está incluido en tu proyecto. Solo necesitas importarlo:

```tsx
import { OfferTopBar } from "@/components/ui/offer-topbar";
```

## Uso Básico

```tsx
<OfferTopBar
  variant="urgent"
  offerText="para las primeras 10 personas"
  discountPercentage={40}
  limitQuantity={10}
  onActionClick={() => console.log("¡Oferta aprovechada!")}
/>
```

## Props

| Prop | Tipo | Descripción | Default |
|------|------|-------------|---------|
| `offerText` | `string` | Texto principal de la oferta | - |
| `discountPercentage` | `number` | Porcentaje de descuento (opcional) | - |
| `limitQuantity` | `number` | Cantidad límite disponible | - |
| `timeLeft` | `number` | Tiempo restante en segundos | - |
| `actionText` | `string` | Texto del botón de acción | "¡Aprovecha ahora!" |
| `onActionClick` | `() => void` | Función al hacer clic en el botón | - |
| `onClose` | `() => void` | Función al cerrar el TopBar | - |
| `closeable` | `boolean` | Si se puede cerrar | `true` |
| `showUrgencyIcon` | `boolean` | Mostrar ícono de urgencia | `true` |
| `variant` | `"urgent" \| "limited" \| "flash" \| "special"` | Estilo visual | `"urgent"` |
| `animation` | `"none" \| "pulse" \| "bounce" \| "flash"` | Animación CSS | `"none"` |

## Variantes

### `urgent` (Rojo)
Para ofertas urgentes que requieren acción inmediata.

### `limited` (Naranja)
Para ofertas con cantidad limitada.

### `flash` (Morado)
Para ofertas flash de corta duración.

### `special` (Azul)
Para ofertas especiales o promociones exclusivas.

## Ejemplos

### Oferta con cuenta regresiva
```tsx
<OfferTopBar
  variant="urgent"
  animation="pulse"
  offerText="para las primeras 10 personas"
  discountPercentage={40}
  timeLeft={3600} // 1 hora
  onActionClick={() => window.location.href = '/checkout'}
/>
```

### Oferta flash sin límite de tiempo
```tsx
<OfferTopBar
  variant="flash"
  animation="flash"
  offerText="¡Flash Sale en todos los productos!"
  discountPercentage={25}
  closeable={false}
/>
```

### Oferta simple informativa
```tsx
<OfferTopBar
  variant="special"
  offerText="¡Envío gratis en compras mayores a $50!"
  showUrgencyIcon={false}
/>
```

## Funcionalidades Avanzadas

### Cuenta Regresiva Automática
El componente maneja automáticamente la cuenta regresiva cuando se proporciona `timeLeft`:
- Formato inteligente: muestra horas, minutos y segundos según corresponda
- Se actualiza cada segundo
- Se detiene automáticamente cuando llega a 0

### Responsive Design
El componente es completamente responsive:
- En móviles: texto más pequeño y elementos apilados
- En desktop: layout horizontal con todos los elementos visibles

### Accesibilidad
- Botón de cierre con texto para lectores de pantalla
- Colores con suficiente contraste
- Navegación por teclado soportada

## Personalización

Puedes personalizar los estilos usando las clases de Tailwind CSS:

```tsx
<OfferTopBar
  className="shadow-lg border-b-2"
  variant="urgent"
  offerText="Mi oferta personalizada"
/>
```

## Integración con Estado Global

Para manejar múltiples TopBars o persistir el estado:

```tsx
const [topBarVisible, setTopBarVisible] = useState(true);

return topBarVisible ? (
  <OfferTopBar
    variant="urgent"
    offerText="Mi oferta"
    onClose={() => setTopBarVisible(false)}
  />
) : null;
```
