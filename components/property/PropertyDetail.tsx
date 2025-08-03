import { PropertyProps } from "@/interfaces";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div>
      <h1 className="text-4xl font-bold">{property.name}</h1>
      <div className="flex items-center space-x-2 mt-2 text-gray-600">
        <span className="text-yellow-500">{property.rating} stars</span>
        <span>• {property.address.city}, {property.address.country}</span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <img src={property.image} alt={property.name} className="col-span-2 w-full h-96 object-cover rounded-lg" />
        <img src={property.image} alt="img1" className="w-full h-48 object-cover rounded-lg" />
        <img src={property.image} alt="img2" className="w-full h-48 object-cover rounded-lg" />
      </div>

      {/* Description Tabs */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>What we offer:</strong> {property.description}</p>
          <p><strong>About host:</strong> Great experience with verified host.</p>
        </div>
      </div>

      {/* Amenities */}
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">What this place offers</h2>
        <ul className="flex flex-wrap gap-2">
          {property.category.map((amenity, index) => (
            <li key={index} className="bg-gray-100 text-sm px-3 py-1 rounded-full">
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PropertyDetail;
