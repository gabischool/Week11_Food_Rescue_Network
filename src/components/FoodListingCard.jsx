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
import { useState } from "react";
// import { isListingClosingSoon } from "../data/foodListings";


function FoodListingCard({cunto}) {

  const [showDetails, setShowDetails] = useState(false);
  const isClosingSoon = false
  const isFeatured = false

  const closingClass = isClosingSoon ? " listing-card--closing" : "";
  const featuredClass = isFeatured ? " listing-card--featured" : "";
  const cardClassName = "listing-card" + closingClass + featuredClass;

  
  function handleToggleDetails() {
    setShowDetails(!showDetails);
  }


  return (
    <article className={cardClassName}>
      <div className="listing-media">
        <img src={cunto.imageUrl}alt={cunto.title}/>
        <div className="listing-media-tag">{cunto.portions}portions</div>
      </div>

      <div className="listing-body">
        <h2 className="listing-title">{cunto.title}</h2>
        <p className="listing-provider">{cunto.provider}</p>

        <div className="badge-row">
          <span className="badge badge--category">{cunto.category}</span>
          <span className="badge badge--available">{cunto.status}</span>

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
            {cunto.pickupNeighborhood}
          </span>
          <span className="listing-meta-item">
            <span aria-hidden="true">🍽️</span>
            Feeds about {cunto.portions}
          </span>
        </div>

        <button type="button" onClick = {handleToggleDetails} className="details-button">
          Show pickup details
        </button>

        {showDetails && (

        <div className="listing-details">
          <div className="detail-row">
            <span className="detail-label">About</span>
            <span className="detail-value">{cunto.description}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Neighbourhood</span>
            <span className="detail-value">{cunto.pickupNeighborhood}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Storage</span>
            <span className="detail-value">{cunto.storageInstructions}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Allergens</span>
            {cunto.allergens.length > 0 ? (
              <div className="allergen-row">
                {cunto.allergens.map((allergen) => (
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
        )}
      </div>
    </article>
  );
}

export default FoodListingCard;
