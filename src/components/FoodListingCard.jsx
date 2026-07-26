import{isListingClosingSoon} from "../data/foodListings"
import { useState } from "react";


/*
 * FoodListingCard — renders ONE listing. Markup and CSS are done.
 *
 * Take a listing as a prop and fill every PLACEHOLDER from it
 * (src/data/foodListings.js). Title and provider show the pattern.
 *
 * The two `false` values come from the listing too — the data file
 * exports a helper for the closing-soon rule.
 *
 * The card remembers its own open/closed state: show the panel only
 * when open, and flip the button label.
 */

function FoodListingCard({listing}) {
  const[isOpen,setIsOpen] = useState(false);
  const isClosingSoon = isListingClosingSoon(listing);
  const isFeatured =listing .features;

  const closingClass = isClosingSoon ? " listing-card--closing" : "";
  const featuredClass = isFeatured ? " listing-card--featured" : "";
  const cardClassName = "listing-card" + closingClass + featuredClass;

  return (
    <article className={cardClassName}>
      <div className="listing-media">
        <img src={listing. imageUrl} alt={listing. imageUrl} />
        <div className="listing-media-tag">{listing.portions}portions </div>
      </div>

      <div className="listing-body">
        <h2 className="listing-title">{listing.title}</h2>
        <p className="listing-provider">{listing.provider}</p>

        <div className="badge-row">
          <span className="badge badge--category">{listing.category}</span>
          <span className="badge badge--available">{listing.status}</span>

          {isClosingSoon && (
            <span className="badge badge--closing">Closing Soon</span>
          )}
          {isFeatured && (
            <span className="badge badge--featured">Featured</span>
          )}
        </div>

        <div className="listing-meta">
          
          <span className="listing-meta-item">
            <span aria-hidden="true">📍</span>
            {listing. pickupNeighborhood}
          </span>
          <span className="listing-meta-item">
            <span aria-hidden="true">🍽️</span>
            Feeds about {listing.portions} People
          </span>
        </div>

        <button type="button" className="details-button">
          Show pickup details{listing.description}
        </button>

        <div className="listing-details">
          <div className="detail-row">
            <span className="detail-label">About</span>
            <span className="detail-value">{listing. description}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Neighbourhood</span>
            <span className="detail-value">{listing. pickupNeighborhood}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Storage</span>
            <span className="detail-value">{listing.storageInstructions}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Allergens</span>
            {listing.allergens.length > 0 ? (
              <div className="allergen-row">
                {listing.allergens.map((allergen) => (
                  <span className="allergen-chip" key={allergen}>
                    {allergen}
                  </span>
                ))}
              </div>
            ) : (
              <span className="allergen-none">No listed allergens</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default FoodListingCard;
