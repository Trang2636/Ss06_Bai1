import {useEffect, useState} from 'react';
import {formatDateVi} from './dateUtils.js';

export default function RoomsView({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không thể tải danh sách phòng');
        return res.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`).then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch phòng');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!cancelled) {
          setRooms(roomsData);
          setBookings(bookingsData);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="filter-row">
        <label className="date-pill">
          <span>Ngày: {formatDateVi(selectedDate)}</span>
          <input
            type="date"
            aria-label="Chọn ngày xem phòng"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) setSelectedDate(event.target.value);
            }}
          />
        </label>
      </div>

      {error && <p className="status-message error">{error}</p>}

      {loading ? (
        <p className="status-message">Đang tải danh sách phòng...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((b) => Number(b.roomId) === Number(room.id));
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                {roomBookings.length > 0 ? (
                  <div className="slot-list">
                    {roomBookings.map((booking) => (
                      <p key={booking.id} className="card-meta">
                        {booking.startTime}–{booking.endTime} đã đặt
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="card-meta">Còn trống cả ngày</p>
                )}
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
