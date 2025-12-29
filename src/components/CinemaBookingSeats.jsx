import React, { useMemo, useState } from "react";

const CinemaBookingSeats = ({
  layout = {
    rows: 8,
    seatsPerRow: 12,
    aislePosiotion: 5,
  },

  SeatTypes = {
    silver: { name: "Regular ", price: 150, rows: [0, 1, 2] },
    gold: { name: "Premium ", price: 350, rows: [3, 4, 5] },
    Platinum: { name: "VIP ", price: 550, rows: [6, 7] },
  },
  bookedSeats = [],
  currency = "₹",
  onBookingComplete = () => {},
  title = "Cinema Hall Booking",
  subtitle = "Select Your Seats ",
}) => {
  const colors = [
    "blue",
    "purple",
    "yellow",
    "green",
    "red",
    "indigo",
    "pink",
    "gray",
  ];
  const getSeatType = (row) => {
    const seatTypesEntries = Object.entries(SeatTypes);

    for (let i = 0; i < seatTypesEntries.length; i++) {
      const [type, config] = seatTypesEntries[i];
      if (config.rows.includes(row)) {
        const color = colors[i % colors.length];
        return { type, color, ...config };
      }
    }
    const [firstType, firstConfig] = seatTypesEntries[0];
    return { type: firstType, color: colors[0], ...firstConfig };
  };

  const iniializeSeats = useMemo(() => {
    const seats = [];

    for (let row = 0; row < layout.rows; row++) {
      const seatRow = [];
      const seatTypeInfo = getSeatType(row);

      for (let seat = 0; seat < layout.seatsPerRow; seat++) {
        const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;

        seatRow.push({
          id: seatId,
          row,
          seat,
          type: seatTypeInfo?.type || "Regular",
          price: seatTypeInfo?.price || 150,
          color: seatTypeInfo?.color || "blue",
          status: bookedSeats.includes(seatId) ? "booked" : "available",
          selected: false,
        });
      }
      seats.push(seatRow);
    }

    return seats;
  }, [layout, SeatTypes, bookedSeats]);
  const [seats, setSeats] = useState(iniializeSeats);
  const [selectedSeat, setSelectedSeat] = useState([]);

  const getTotalPrice = () => {
    var GST_AMOUNT = 1.18;
    const subtotal = selectedSeat.reduce(
      (total, seat) => total + seat.price,
      0
    );
    const withGst = subtotal * GST_AMOUNT;
    const gst = withGst - subtotal;

    return {
      withGst,
      gst,
    };
  };

  const { withGst, gst } = getTotalPrice();
  const handleSeatClick = (rowIndx, seatindx) => {
    const seat = seats[rowIndx][seatindx];
    if (seat.status === "booked") return;

    const isCurrentlySelected = seat.selected;

    setSeats((prevSeats) => {
      return prevSeats.map((row, rIndx) =>
        row.map((s, sIndx) => {
          if (rIndx === rowIndx && sIndx === seatindx) {
            return { ...s, selected: !s.selected };
          }
          return s;
        })
      );
    });

    if (isCurrentlySelected) {
      setSelectedSeat((prev) => prev.filter((s) => s.id !== seat.id));
    } else {
      setSelectedSeat((prev) => [...prev, seat]);
    }
  };

  const uniqueSeatTypes = Object.entries(SeatTypes).map(
    ([type, config], index) => {
      return {
        type,
        color: colors[index % colors.length],
        ...config,
      };
    }
  );

  const getColorClass = (colorName) => {
    const colorMap = {
      blue: `bg-blue-200 border-white text-white hover:bg-blue-400 hover: text-blue-500 hover:border-blue`,
      purple: `bg-purple-200 border-white text-white hover:bg-purple-400 hover:text-white hover:border-purple`,
      yellow: `bg-yellow-200 border-white text-white hover:bg-yellow-400 hover:text-white hover:border-yellow`,
      green: `bg-green-200 border-white text-white hover:bg-white hover:text-white hover:border-green`,
      red: `bg-red-200 border-white text-white hover:bg-white hover:text-white hover:border-red`,
      indigo: `bg-indigo-200 border-white text-white hover:bg-white hover:text-white hover:border-indigo`,
      pink: `bg-pink-200 border-white text-white hover:bg-white hover:text-white hover:border-pink`,
      gray: `bg-gray-200 border-white text-white hover:bg-white hover:text-white hover:border-gray`,
    };

    return colorMap[colorName] || colorMap.blue;
  };

  const getSeatClassName = (seat) => {
    const baseClass = `w-8 h-8 sm:w-10 h-10 lg:h-12 w-12 m-1 rounded-t-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center text-xs sm:text-sm font-bold border-white text-white`;

    if (seat.status === "booked") {
      return `${baseClass} bg-gray-400 border-gray-500 text-gray-600 cursor-not-allowed`;
    }

    if (seat.selected) {
      return `${baseClass} bg-green-600 border-white transform scale-110`;
    }
    return `${baseClass} ${getColorClass(seat.color)}`;
  };

  const renderSeatSection = (seatRow, startIndex, endIndex) => {
    return (
      <div className="flex">
        {seatRow.slice(startIndex, endIndex).map((seat, index) => {
          return (
            <div
              className={getSeatClassName(seat)}
              key={seat.id}
              onClick={() => handleSeatClick(seat.row, startIndex + index)}
            >
              {"   "}

              {startIndex + index + 1}
            </div>
          );
        })}
      </div>
    );
  };

  const handleBooking = () => {};

  return (
    <div className="w-full min-h-screen  bg-black p-4 ">
      <div className="max-w-6xl mx-auto bg-black rounded-lg shadow-lg p-6 ">
        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-2  text-white ">
          {title}
        </h1>
        <p className="mx-auto text-center mb-2 text-gray-400">{subtitle}</p>
      </div>

      <div>
        <div className=" w-[80%] mx-auto shadow-inner bg-linear-to-r from-gray-300 via-gray-600 to-gray-300 h-4 rounded-md border" />
        <p className="text-center text-gray-500  my-4">SCREEN</p>
      </div>

      <div className="mb-6 overflow-x-auto">
        <div className="flex flex-col items-center min-w-max">
          {seats.map((row, rowIndx) => {
            return (
              <div key={rowIndx} className=" flex items-center mb-2 ">
                <span className="w-8 text-center font-bold text-gray-600 mr-4">
                  {String.fromCharCode(65 + rowIndx)}
                </span>
                {renderSeatSection(row, 0, layout.aislePosiotion)}

                <div className="w-8 text-white"></div>
                {renderSeatSection(
                  row,
                  layout.aislePosiotion,
                  layout.seatsPerRow
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6 mb-6 p-4 text-white rounded-lg">
        {uniqueSeatTypes.map((seatType) => {
          return (
            <div key={seatType.type} className="flex items-center">
              <div
                className={`w-6 h-6 border-2 rounded-t-lg mr-2 ${
                  getColorClass(seatType.color) || "bg-blue-100 border-blue-300"
                }`}
              ></div>
              <span className="text-sm">
                {seatType.name} ({currency} {seatType.price})
              </span>
            </div>
          );
        })}

        <div className="flex items-center">
          <div className="w-6 h-6 bg-green-500 border-2 border-white rounded-t-lg mr-2"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-500 border-2 border-white rounded-t-lg mr-2"></div>
          <span className="text-sm">Booked</span>
        </div>
      </div>

      <div className="text-white rounded-lg p-4 mb-4 ">
        <h3 className="font-bold text-lg mb-2 ">Booking Summery</h3>
        {selectedSeat.length > 0 ? (
          <div>
            <p className="mb-2 ">
              Selected Seats :{" "}
              <span className="font-medium text-green-200">
                {selectedSeat.map((s) => s.id).join(",")}
              </span>
            </p>
            <div>
              <span>
                Total Selected Seats :{" "}
                <span className="text-green-200">{selectedSeat.length}</span>
              </span>
            </div>

            <span className="text-xs text-gray-400">18% GST : ₹ {gst} </span>
            <p className="text-xl font-bold text-green-400">
              Total : {currency}
              {withGst}
            </p>
          </div>
        ) : (
          <div className="text-gray-300"> No Seat Selected</div>
        )}
      </div>
      <button
        onClick={handleBooking}
        disabled={selectedSeat.length === 0}
        className={`w-full py-3 px-6 rounded-lg font-bold text-lg transition-all duration-200 ${
          selectedSeat.length > 0
            ? "bg-green-600 text-white cursor-pointer"
            : "bg-gray-500 corsor-not-allowed"
        }`}
      >
        {selectedSeat.length > 0
          ? ` Book ${selectedSeat.length} Seat (s) - ${currency} ${withGst} include gst 18%`
          : "Select Seats To Book "}
      </button>
    </div>
  );
};

export default CinemaBookingSeats;
