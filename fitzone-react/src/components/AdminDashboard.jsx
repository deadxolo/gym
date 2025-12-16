import { useState, useEffect } from 'react';
import { classSchedule as initialSchedule } from '../data/scheduleData';

function AdminDashboard({ onClose }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [schedule, setSchedule] = useState(initialSchedule);
  const [members, setMembers] = useState([
    { id: 'M001', name: 'John Smith', email: 'john@email.com', plan: 'Elite', status: 'Active', joinDate: '2024-01-15', lastVisit: '2025-12-15' },
    { id: 'M002', name: 'Sarah Johnson', email: 'sarah@email.com', plan: 'Premium', status: 'Active', joinDate: '2024-03-20', lastVisit: '2025-12-14' },
    { id: 'M003', name: 'Mike Chen', email: 'mike@email.com', plan: 'Basic', status: 'Active', joinDate: '2024-06-10', lastVisit: '2025-12-13' },
    { id: 'M004', name: 'Emily Davis', email: 'emily@email.com', plan: 'Premium', status: 'Inactive', joinDate: '2024-02-28', lastVisit: '2025-11-20' },
    { id: 'M005', name: 'David Wilson', email: 'david@email.com', plan: 'Elite', status: 'Active', joinDate: '2024-04-05', lastVisit: '2025-12-16' },
  ]);
  const [trainers, setTrainers] = useState([
    { id: 'T001', name: 'Sarah Mitchell', specialty: 'Strength & Conditioning', email: 'sarah.m@fitzone.com', status: 'Active', clients: 24 },
    { id: 'T002', name: 'Marcus Johnson', specialty: 'HIIT & Cardio', email: 'marcus@fitzone.com', status: 'Active', clients: 31 },
    { id: 'T003', name: 'Emily Chen', specialty: 'Yoga & Mindfulness', email: 'emily.c@fitzone.com', status: 'Active', clients: 28 },
    { id: 'T004', name: 'David Rodriguez', specialty: 'Boxing & Martial Arts', email: 'david.r@fitzone.com', status: 'Active', clients: 19 },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Stats
  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter(m => m.status === 'Active').length,
    totalTrainers: trainers.length,
    totalClasses: schedule.length,
    todayCheckIns: 47,
    monthlyRevenue: 28750,
  };

  // Form state
  const [formData, setFormData] = useState({});

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditItem(null);
    setFormData({});
  };

  const handleSave = () => {
    if (modalType === 'member') {
      if (editItem) {
        setMembers(members.map(m => m.id === editItem.id ? { ...formData } : m));
      } else {
        setMembers([...members, { ...formData, id: `M${String(members.length + 1).padStart(3, '0')}` }]);
      }
    } else if (modalType === 'trainer') {
      if (editItem) {
        setTrainers(trainers.map(t => t.id === editItem.id ? { ...formData } : t));
      } else {
        setTrainers([...trainers, { ...formData, id: `T${String(trainers.length + 1).padStart(3, '0')}`, clients: 0 }]);
      }
    } else if (modalType === 'class') {
      if (editItem) {
        setSchedule(schedule.map((s, i) => i === editItem.index ? { ...formData } : s));
      } else {
        setSchedule([...schedule, { ...formData }]);
      }
    }
    closeModal();
  };

  const handleDelete = (type, id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (type === 'member') {
        setMembers(members.filter(m => m.id !== id));
      } else if (type === 'trainer') {
        setTrainers(trainers.filter(t => t.id !== id));
      } else if (type === 'class') {
        setSchedule(schedule.filter((_, i) => i !== id));
      }
    }
  };

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTrainers = trainers.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-overlay">
      <div className="admin-dashboard">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="admin-logo">
            <i className="fas fa-dumbbell"></i>
            <span>FitZone</span>
            <small>Admin Panel</small>
          </div>

          <nav className="admin-nav">
            <button
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <i className="fas fa-th-large"></i>
              <span>Dashboard</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'members' ? 'active' : ''}`}
              onClick={() => setActiveTab('members')}
            >
              <i className="fas fa-users"></i>
              <span>Members</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'trainers' ? 'active' : ''}`}
              onClick={() => setActiveTab('trainers')}
            >
              <i className="fas fa-user-tie"></i>
              <span>Trainers</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'schedule' ? 'active' : ''}`}
              onClick={() => setActiveTab('schedule')}
            >
              <i className="fas fa-calendar-alt"></i>
              <span>Schedule</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <i className="fas fa-chart-line"></i>
              <span>Analytics</span>
            </button>
            <button
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <i className="fas fa-cog"></i>
              <span>Settings</span>
            </button>
          </nav>

          <button className="admin-close-btn" onClick={onClose}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Exit Admin</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {/* Header */}
          <header className="admin-header">
            <div className="header-left">
              <h1>
                {activeTab === 'dashboard' && 'Dashboard Overview'}
                {activeTab === 'members' && 'Member Management'}
                {activeTab === 'trainers' && 'Trainer Management'}
                {activeTab === 'schedule' && 'Class Schedule'}
                {activeTab === 'analytics' && 'Analytics & Reports'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="header-date">
                <i className="fas fa-calendar"></i>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="header-right">
              <div className="admin-search">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="admin-profile">
                <div className="profile-avatar">
                  <i className="fas fa-user-shield"></i>
                </div>
                <span>Admin</span>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <div className="admin-content">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="dashboard-content">
                {/* Stats Cards */}
                <div className="stats-grid">
                  <div className="stat-card-admin">
                    <div className="stat-icon blue">
                      <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-details">
                      <h3>{stats.totalMembers}</h3>
                      <p>Total Members</p>
                    </div>
                    <div className="stat-trend up">
                      <i className="fas fa-arrow-up"></i> 12%
                    </div>
                  </div>
                  <div className="stat-card-admin">
                    <div className="stat-icon green">
                      <i className="fas fa-user-check"></i>
                    </div>
                    <div className="stat-details">
                      <h3>{stats.activeMembers}</h3>
                      <p>Active Members</p>
                    </div>
                    <div className="stat-trend up">
                      <i className="fas fa-arrow-up"></i> 8%
                    </div>
                  </div>
                  <div className="stat-card-admin">
                    <div className="stat-icon purple">
                      <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-details">
                      <h3>{stats.todayCheckIns}</h3>
                      <p>Today's Check-ins</p>
                    </div>
                    <div className="stat-trend up">
                      <i className="fas fa-arrow-up"></i> 23%
                    </div>
                  </div>
                  <div className="stat-card-admin">
                    <div className="stat-icon orange">
                      <i className="fas fa-dollar-sign"></i>
                    </div>
                    <div className="stat-details">
                      <h3>${stats.monthlyRevenue.toLocaleString()}</h3>
                      <p>Monthly Revenue</p>
                    </div>
                    <div className="stat-trend up">
                      <i className="fas fa-arrow-up"></i> 15%
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="quick-actions">
                  <h2>Quick Actions</h2>
                  <div className="actions-grid">
                    <button className="action-btn" onClick={() => { setActiveTab('members'); openModal('member'); }}>
                      <i className="fas fa-user-plus"></i>
                      <span>Add Member</span>
                    </button>
                    <button className="action-btn" onClick={() => { setActiveTab('schedule'); openModal('class'); }}>
                      <i className="fas fa-plus-circle"></i>
                      <span>Add Class</span>
                    </button>
                    <button className="action-btn" onClick={() => setActiveTab('analytics')}>
                      <i className="fas fa-file-alt"></i>
                      <span>View Reports</span>
                    </button>
                    <button className="action-btn" onClick={() => setActiveTab('settings')}>
                      <i className="fas fa-sliders-h"></i>
                      <span>Settings</span>
                    </button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="recent-activity">
                  <h2>Recent Activity</h2>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-icon green">
                        <i className="fas fa-user-plus"></i>
                      </div>
                      <div className="activity-details">
                        <p><strong>New member registered:</strong> David Wilson</p>
                        <span>2 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon blue">
                        <i className="fas fa-fingerprint"></i>
                      </div>
                      <div className="activity-details">
                        <p><strong>Check-in:</strong> Sarah Johnson - HIIT Training</p>
                        <span>3 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon purple">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div className="activity-details">
                        <p><strong>Payment received:</strong> $99 - Elite Plan</p>
                        <span>5 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon orange">
                        <i className="fas fa-calendar-plus"></i>
                      </div>
                      <div className="activity-details">
                        <p><strong>New class added:</strong> Advanced Boxing</p>
                        <span>1 day ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Members Tab */}
            {activeTab === 'members' && (
              <div className="table-section">
                <div className="table-header">
                  <h2>All Members ({filteredMembers.length})</h2>
                  <button className="btn-add" onClick={() => openModal('member')}>
                    <i className="fas fa-plus"></i> Add Member
                  </button>
                </div>
                <div className="table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Plan</th>
                        <th>Status</th>
                        <th>Join Date</th>
                        <th>Last Visit</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.map(member => (
                        <tr key={member.id}>
                          <td>{member.id}</td>
                          <td>
                            <div className="user-cell">
                              <div className="user-avatar">{member.name.charAt(0)}</div>
                              {member.name}
                            </div>
                          </td>
                          <td>{member.email}</td>
                          <td><span className={`plan-badge ${member.plan.toLowerCase()}`}>{member.plan}</span></td>
                          <td><span className={`status-badge ${member.status.toLowerCase()}`}>{member.status}</span></td>
                          <td>{member.joinDate}</td>
                          <td>{member.lastVisit}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-edit" onClick={() => openModal('member', member)}>
                                <i className="fas fa-edit"></i>
                              </button>
                              <button className="btn-delete" onClick={() => handleDelete('member', member.id)}>
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Trainers Tab */}
            {activeTab === 'trainers' && (
              <div className="table-section">
                <div className="table-header">
                  <h2>All Trainers ({filteredTrainers.length})</h2>
                  <button className="btn-add" onClick={() => openModal('trainer')}>
                    <i className="fas fa-plus"></i> Add Trainer
                  </button>
                </div>
                <div className="table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Specialty</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Clients</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTrainers.map(trainer => (
                        <tr key={trainer.id}>
                          <td>{trainer.id}</td>
                          <td>
                            <div className="user-cell">
                              <div className="user-avatar trainer">{trainer.name.charAt(0)}</div>
                              {trainer.name}
                            </div>
                          </td>
                          <td>{trainer.specialty}</td>
                          <td>{trainer.email}</td>
                          <td><span className={`status-badge ${trainer.status.toLowerCase()}`}>{trainer.status}</span></td>
                          <td>{trainer.clients}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-edit" onClick={() => openModal('trainer', trainer)}>
                                <i className="fas fa-edit"></i>
                              </button>
                              <button className="btn-delete" onClick={() => handleDelete('trainer', trainer.id)}>
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Schedule Tab */}
            {activeTab === 'schedule' && (
              <div className="table-section">
                <div className="table-header">
                  <h2>Class Schedule ({schedule.length} classes)</h2>
                  <button className="btn-add" onClick={() => openModal('class')}>
                    <i className="fas fa-plus"></i> Add Class
                  </button>
                </div>
                <div className="table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Day</th>
                        <th>Time</th>
                        <th>Class</th>
                        <th>Trainer</th>
                        <th>Duration</th>
                        <th>Level</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.map((item, index) => (
                        <tr key={index}>
                          <td className="capitalize">{item.day}</td>
                          <td>{item.time}</td>
                          <td><strong>{item.class}</strong></td>
                          <td>{item.trainer}</td>
                          <td>{item.duration}</td>
                          <td><span className={`level-badge ${item.level.toLowerCase().replace(' ', '-')}`}>{item.level}</span></td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-edit" onClick={() => openModal('class', { ...item, index })}>
                                <i className="fas fa-edit"></i>
                              </button>
                              <button className="btn-delete" onClick={() => handleDelete('class', index)}>
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="analytics-content">
                <div className="analytics-grid">
                  <div className="analytics-card">
                    <h3><i className="fas fa-chart-bar"></i> Membership Distribution</h3>
                    <div className="chart-placeholder">
                      <div className="bar-chart">
                        <div className="bar" style={{ height: '60%' }}><span>Basic</span><strong>30%</strong></div>
                        <div className="bar" style={{ height: '80%' }}><span>Premium</span><strong>45%</strong></div>
                        <div className="bar" style={{ height: '50%' }}><span>Elite</span><strong>25%</strong></div>
                      </div>
                    </div>
                  </div>
                  <div className="analytics-card">
                    <h3><i className="fas fa-chart-line"></i> Weekly Check-ins</h3>
                    <div className="chart-placeholder">
                      <div className="line-chart">
                        <div className="line-point" style={{ bottom: '40%', left: '10%' }}><span>Mon</span></div>
                        <div className="line-point" style={{ bottom: '60%', left: '25%' }}><span>Tue</span></div>
                        <div className="line-point" style={{ bottom: '45%', left: '40%' }}><span>Wed</span></div>
                        <div className="line-point" style={{ bottom: '70%', left: '55%' }}><span>Thu</span></div>
                        <div className="line-point" style={{ bottom: '55%', left: '70%' }}><span>Fri</span></div>
                        <div className="line-point" style={{ bottom: '85%', left: '85%' }}><span>Sat</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="analytics-card full-width">
                    <h3><i className="fas fa-list-ol"></i> Top Classes This Month</h3>
                    <div className="top-classes">
                      <div className="top-class-item">
                        <span className="rank">1</span>
                        <span className="class-name">HIIT Training</span>
                        <div className="progress-bar"><div style={{ width: '95%' }}></div></div>
                        <span className="count">234 bookings</span>
                      </div>
                      <div className="top-class-item">
                        <span className="rank">2</span>
                        <span className="class-name">Yoga & Pilates</span>
                        <div className="progress-bar"><div style={{ width: '82%' }}></div></div>
                        <span className="count">198 bookings</span>
                      </div>
                      <div className="top-class-item">
                        <span className="rank">3</span>
                        <span className="class-name">Spin Classes</span>
                        <div className="progress-bar"><div style={{ width: '75%' }}></div></div>
                        <span className="count">176 bookings</span>
                      </div>
                      <div className="top-class-item">
                        <span className="rank">4</span>
                        <span className="class-name">Boxing & Kickboxing</span>
                        <div className="progress-bar"><div style={{ width: '68%' }}></div></div>
                        <span className="count">156 bookings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="settings-content">
                <div className="settings-section">
                  <h2><i className="fas fa-building"></i> Gym Information</h2>
                  <div className="settings-form">
                    <div className="form-group-admin">
                      <label>Gym Name</label>
                      <input type="text" defaultValue="FitZone" />
                    </div>
                    <div className="form-group-admin">
                      <label>Address</label>
                      <input type="text" defaultValue="123 Fitness Street, Downtown, New York, NY 10001" />
                    </div>
                    <div className="form-group-admin">
                      <label>Phone</label>
                      <input type="text" defaultValue="+1 (555) 123-4567" />
                    </div>
                    <div className="form-group-admin">
                      <label>Email</label>
                      <input type="email" defaultValue="info@fitzone.com" />
                    </div>
                  </div>
                </div>
                <div className="settings-section">
                  <h2><i className="fas fa-clock"></i> Operating Hours</h2>
                  <div className="settings-form">
                    <div className="form-group-admin">
                      <label>Weekdays</label>
                      <input type="text" defaultValue="6:00 AM - 10:00 PM" />
                    </div>
                    <div className="form-group-admin">
                      <label>Weekends</label>
                      <input type="text" defaultValue="8:00 AM - 8:00 PM" />
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary save-settings">
                  <i className="fas fa-save"></i> Save Settings
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {editItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              {modalType === 'member' && (
                <>
                  <div className="form-group-admin">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Plan</label>
                    <select name="plan" value={formData.plan || ''} onChange={handleInputChange}>
                      <option value="">Select Plan</option>
                      <option value="Basic">Basic</option>
                      <option value="Premium">Premium</option>
                      <option value="Elite">Elite</option>
                    </select>
                  </div>
                  <div className="form-group-admin">
                    <label>Status</label>
                    <select name="status" value={formData.status || ''} onChange={handleInputChange}>
                      <option value="">Select Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}
              {modalType === 'trainer' && (
                <>
                  <div className="form-group-admin">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Specialty</label>
                    <input type="text" name="specialty" value={formData.specialty || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Status</label>
                    <select name="status" value={formData.status || ''} onChange={handleInputChange}>
                      <option value="">Select Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </>
              )}
              {modalType === 'class' && (
                <>
                  <div className="form-group-admin">
                    <label>Day</label>
                    <select name="day" value={formData.day || ''} onChange={handleInputChange}>
                      <option value="">Select Day</option>
                      <option value="monday">Monday</option>
                      <option value="tuesday">Tuesday</option>
                      <option value="wednesday">Wednesday</option>
                      <option value="thursday">Thursday</option>
                      <option value="friday">Friday</option>
                      <option value="saturday">Saturday</option>
                      <option value="sunday">Sunday</option>
                    </select>
                  </div>
                  <div className="form-group-admin">
                    <label>Time</label>
                    <input type="time" name="time" value={formData.time || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Class Name</label>
                    <input type="text" name="class" value={formData.class || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Trainer</label>
                    <select name="trainer" value={formData.trainer || ''} onChange={handleInputChange}>
                      <option value="">Select Trainer</option>
                      {trainers.map(t => (
                        <option key={t.id} value={t.name}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group-admin">
                    <label>Duration</label>
                    <input type="text" name="duration" value={formData.duration || ''} placeholder="e.g., 45 min" onChange={handleInputChange} />
                  </div>
                  <div className="form-group-admin">
                    <label>Level</label>
                    <select name="level" value={formData.level || ''} onChange={handleInputChange}>
                      <option value="">Select Level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="All Levels">All Levels</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>
                <i className="fas fa-save"></i> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
