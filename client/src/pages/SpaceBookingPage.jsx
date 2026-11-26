import { useState } from 'react';

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In Week 5, this will POST to the backend
    setMessage('Booking request submitted successfully (UI only for now)!');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Book a Study Space</h2>
      {message && <p className="text-green-600 mb-2">{message}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <select name="spaceId" value={form.spaceId} onChange={handleChange} className="p-2 border rounded" required>
          <option value="">Select a study space</option>
          <option value="1">Room A (4 seats)</option>
          <option value="2">Room B (6 seats)</option>
          <option value="3">Quiet Zone (2 seats)</option>
        </select>
        <input type="date" name="date" value={form.date} onChange={handleChange} className="p-2 border rounded" required />
        <div className="flex gap-2">
          <input type="time" name="startTime" value={form.startTime} onChange={handleChange} className="p-2 border rounded w-full" required />
          <input type="time" name="endTime" value={form.endTime} onChange={handleChange} className="p-2 border rounded w-full" required />
        </div>
        <button type="submit" className="bg-indigo-600 text-white p-2 rounded">Request Booking</button>
      </form>
    </div>
  );
}
