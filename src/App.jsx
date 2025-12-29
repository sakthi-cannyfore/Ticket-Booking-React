import React from "react";
import CinemaBookingSeats from "./components/CinemaBookingSeats";

const App = () => {
  return (
    <div className="bg-black">
      <CinemaBookingSeats
        layout={{
          rows: 8,
          seatsPerRow: 12,
          aislePosiotion: 5,
        }}
        SeatPosition={{
          silver: { name: "Regular (Silver) ", price: 150, rows: [0, 1, 2] },
          gold: { name: "Premium (Gold) ", price: 350, rows: [3, 4, 5] },
          Platinum: { name: "VIP (Platinum) ", price: 550, rows: [6, 7] },
        }}
        // bookedSeats={["D2","D3"]}
      />
    </div>
  );
};

export default App;
