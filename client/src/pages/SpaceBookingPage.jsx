
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { ErrorMessage, Loading, Notice } from '../components/Feedback';
import { useFetch } from '../hooks/useFetch';

export default function SpaceBookingPage() {
  const { data: spaces, loading, error } = useFetch('/spaces');

  const [spaceId, setSpaceId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);

  const today = new Date().toLocaleDateString('en-CA');

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');

    if (date < today) {
      setFormError('Please select today or a future date.');
      return;
    }

    const start = new Date(`${date}T${startTime}`);
    const end = new Date(`${date}T${endTime}`);

    if (end <= start) {
      setFormError('End time must be after the start time.');
      return;
    }

    setBusy(true);

    try {
      await api('/bookings', {
        method: 'POST',
        body: {
          spaceId: Number(spaceId),
          date,
          startTime: start.toISOString(),
          endTime: end.toISOString(),
        },
      });

      setSuccess('Your study space has been booked successfully.');
      setSpaceId('');
      setDate('');
      setStartTime('');
      setEndTime('');
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading text="Loading available spaces..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <main className="booking-page">
      <div className="section-heading">
        <div>
          <span className="section-label">STUDY SPACE RESERVATIONS</span>
          <h1>Book a Study Space</h1>
          <p>Reserve a quiet place to focus, study or work together.</p>
        </div>
      </div>

      <div className="booking-layout">
        <section className="form narrow booking-form">
          <h2>Booking Details</h2>
          <p className="muted">
            Choose your preferred space, date and booking times.
          </p>

          <form onSubmit={onSubmit}>
            <label>
              Select a space
              <select
                className="input"
                required
                value={spaceId}
                onChange={(e) => setSpaceId(e.target.value)}
              >
                <option value="">Choose an available space...</option>
                {spaces?.map((space) => (
                  <option key={space.id} value={space.id}>
                    {space.name} (Capacity: {space.capacity})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Booking date
              <input
                className="input"
                type="date"
                required
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>

            <div className="row">
              <label className="grow">
                Start time
                <input
                  className="input"
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </label>

              <label className="grow">
                End time
                <input
                  className="input"
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </label>
            </div>

            <ErrorMessage message={formError} />
            <Notice message={success} />

            <button className="btn" type="submit" disabled={busy || !spaces?.length}>
              {busy ? 'Confirming booking...' : 'Confirm Booking'}
            </button>
          </form>

          <p className="muted booking-link">
            Already booked a space? <Link to="/my-activity">View my activity</Link>
          </p>
        </section>

        <aside className="booking-information">
          <span className="section-label">PLAN YOUR SESSION</span>
          <h2>Your study time matters.</h2>
          <p>
            Choose a space that suits your needs and reserve a time that works
            for you.
          </p>

          <div className="booking-tip">
            <strong>Before you book</strong>
            <ul>
              <li>Check your selected date and time.</li>
              <li>Choose the right space for your session.</li>
              <li>Remember that existing bookings may prevent a reservation.</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
