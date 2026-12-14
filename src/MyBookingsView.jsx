import {useEffect, useState} from 'react';
import {formatDateVi} from './dateUtils.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [submittingId, setSubmittingId] = useState(null);

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải lịch của tôi');
        return res.json();
      })
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    const id = confirmTarget.id;
    setSubmittingId(id);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch');
      } else {
        setBookings((prev) =>
          prev.map((item) => (item.id === id ? {...item, status: 'cancelled'} : item)),
        );
      }
    } catch {
      setError('Không thể kết nối máy chủ để hủy lịch');
    } finally {
      setSubmittingId(null);
      setConfirmTarget(null);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {error && <p className="status-message error">{error}</p>}

      {loading ? (
        <p className="status-message">Đang tải lịch đặt...</p>
      ) : bookings.length === 0 ? (
        <p className="status-message">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.roomName}</p>
                <p className="card-meta">
                  {formatDateVi(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
                <div className="badge-row">
                  <span className={isCancelled ? 'badge badge-cancelled' : 'badge badge-booked'}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline"
                      disabled={submittingId === booking.id}
                      onClick={() => setConfirmTarget(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title">
          <div className="modal-card">
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc muốn hủy lịch &ldquo;{confirmTarget.title}&rdquo; tại {confirmTarget.roomName} ngày{' '}
              {formatDateVi(confirmTarget.date)} ({confirmTarget.startTime}–{confirmTarget.endTime})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={submittingId !== null}
                onClick={() => setConfirmTarget(null)}
              >
                Không, giữ lại
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={submittingId !== null}
                onClick={handleConfirmCancel}
              >
                {submittingId !== null ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
