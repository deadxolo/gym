import { useState, useEffect } from 'react';
import { classSchedule } from '../data/scheduleData';

function Schedule() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [timezone, setTimezone] = useState('');

  useEffect(() => {
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  const formatTimeToUserTimezone = (timeString, day) => {
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date();
    const currentDay = today.getDay();
    const targetDay = daysOfWeek.indexOf(day.toLowerCase());

    let dayDiff = targetDay - currentDay;
    if (dayDiff < 0) dayDiff += 7;

    const classDate = new Date(today);
    classDate.setDate(today.getDate() + dayDiff);

    const [hours, minutes] = timeString.split(':');
    classDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    return classDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getLevelClass = (level) => {
    if (level.includes('Intermediate')) return 'level-intermediate';
    if (level.includes('Advanced')) return 'level-advanced';
    return 'level-beginner';
  };

  const filteredSchedule = activeFilter === 'all'
    ? classSchedule
    : classSchedule.filter(item => item.day === activeFilter);

  const bookClass = (className, time) => {
    alert(`Class booked successfully!\n\nClass: ${className}\nTime: ${time}\n\nYou will receive a confirmation email shortly.`);
  };

  const days = ['all', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <section className="schedule" id="schedule">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Class Schedule</h2>
          <p className="section-subtitle">Plan your week with our diverse class offerings</p>
          <div className="timezone-info">
            <i className="fas fa-globe"></i>
            <span>Showing times in: <strong>{timezone}</strong></span>
          </div>
        </div>
        <div className="schedule-filters">
          {days.map(day => (
            <button
              key={day}
              className={`filter-btn ${activeFilter === day ? 'active' : ''}`}
              onClick={() => setActiveFilter(day)}
            >
              {day === 'all' ? 'All Days' : day.charAt(0).toUpperCase() + day.slice(1)}
            </button>
          ))}
        </div>
        <div className="schedule-table-wrapper">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Class</th>
                <th>Trainer</th>
                <th>Duration</th>
                <th>Level</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedule.map((item, index) => {
                const formattedTime = formatTimeToUserTimezone(item.time, item.day);
                return (
                  <tr key={index}>
                    <td><strong>{formattedTime}</strong></td>
                    <td>{item.class}</td>
                    <td>{item.trainer}</td>
                    <td>{item.duration}</td>
                    <td>
                      <span className={`class-level ${getLevelClass(item.level)}`}>
                        {item.level}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-book"
                        onClick={() => bookClass(item.class, formattedTime)}
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Schedule;
