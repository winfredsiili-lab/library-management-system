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

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');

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
        body: { spaceId: Number(spaceId), date, startTime: start.toISOString(), endTime: end.toISOString() },
      });
      setSuccess('Booked! You can see it under My activity.');
    } catch (err) {
      // A 409 means someone already holds that slot: show the server's message.
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading text="Loading spaces…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <form className="form narrow" onSubmit={onSubmit}>
      <h1>Book a study space</h1>
      <label>
        Space
        <select className="input" required value={spaceId} onChange={(e) => setSpaceId(e.target.value)}>
          <option value="">Choose a space…</option>
          {spaces?.map((s) => <option key={s.id} value={s.id}>{s.name} (up to {s.capacity})</option>)}
        </select>
      </label>
      <label>Date<input className="input" type="date" required value={date} onChange={(e) => setDate(e.target.value)} /></label>
      <div className="row">
        <label className="grow">Start<input className="input" type="time" required value={startTime} onChange={(e) => setStartTime(e.target.value)} /></label>
        <label className="grow">End<input className="input" type="time" required value={endTime} onChange={(e) => setEndTime(e.target.value)} /></label>
      </div>
      <ErrorMessage message={formError} />
      <Notice message={success} />
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Booking…' : 'Book space'}</button>
      <p className="muted"><Link to="/my-activity">View my bookings</Link></p>
    </form>
  );
}
