import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const getNights = () => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diffTime = outDate.getTime() - inDate.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const total = price * getNights();

  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-24">
      <h3 className="text-xl font-semibold mb-4">${price}/night</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full border rounded p-2 mt-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full border rounded p-2 mt-1"
          />
        </div>
        <div>
          <p className="text-sm">
            Total payment: <strong>${total}</strong>
          </p>
        </div>
        <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">
          Reserve now
        </button>
      </div>
    </div>
  );
};

export default BookingSection;
