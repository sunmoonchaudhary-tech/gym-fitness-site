import { useEffect } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface SEOProps {
  title?: string;
  description?: string;
}

export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    // Dynamically update document title
    const fullTitle = title 
      ? `${title} | ${RESTAURANT_INFO.name}` 
      : `${RESTAURANT_INFO.name} | ${RESTAURANT_INFO.tagline}`;
    document.title = fullTitle;

    // Dynamically update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    const descText = description || "Experience culinary perfection at L'Ambroisie de l'Or, an ultra-luxury three-star Michelin restaurant in Paris. Reserve your sensory tasting experience online.";
    
    if (metaDescription) {
      metaDescription.setAttribute('content', descText);
    } else {
      const newMeta = document.createElement('meta');
      newMeta.name = 'description';
      newMeta.content = descText;
      document.head.appendChild(newMeta);
    }

    // Embed Schema.org JSON-LD Structured Data
    const scriptId = 'restaurant-schema-jsonld';
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": RESTAURANT_INFO.name,
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200",
      "@id": "https://ambroisiedeor.com/#restaurant",
      "url": "https://ambroisiedeor.com",
      "telephone": RESTAURANT_INFO.phone,
      "priceRange": "$$$$",
      "menu": "https://ambroisiedeor.com/#menu",
      "servesCuisine": "Modern French, Gastronomic",
      "acceptsReservations": "true",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "824 Rue de l'Étoile",
        "addressLocality": "Paris",
        "postalCode": "75008",
        "addressCountry": "FR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 48.8566,
        "longitude": 2.3522
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "18:30",
          "closes": "23:30"
        }
      ],
      "starRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1",
        "author": {
          "@type": "Organization",
          "name": "Michelin Guide"
        }
      }
    };

    scriptElement.textContent = JSON.stringify(jsonLd, null, 2);

    return () => {
      // Keep cleanup lightweight if needed
    };
  }, [title, description]);

  return null;
}
