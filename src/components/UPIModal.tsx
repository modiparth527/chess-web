import { useState } from 'react';
import './UPIModal.css';

interface UPIModalProps {
  courseName: string;
  amount: number;
  onClose: () => void;
}

const UPIModal = ({ courseName, amount, onClose }: UPIModalProps) => {
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [step, setStep] = useState<'details' | 'payment'>('details');

  // ⚠️ REPLACE THIS with your actual UPI ID
  const UPI_ID = 'yourname@upi';
  const PAYEE_NAME = 'SixtyFour Squares Shatranj';

  const upiDeepLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(`Enrollment: ${courseName} - ${studentName}`)}`;

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName && studentEmail && studentPhone) {
      setStep('payment');
    }
  };

  return (
    <div className="upi-overlay" onClick={onClose}>
      <div className="upi-modal glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="upi-modal__close" onClick={onClose} aria-label="Close" id="upi-close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="upi-modal__header">
          <div className="upi-modal__icon">♟</div>
          <h2 className="upi-modal__title">
            {step === 'details' ? 'Enrollment Details' : 'Pay via UPI'}
          </h2>
          <p className="upi-modal__subtitle">{courseName}</p>
        </div>

        {step === 'details' ? (
          <form className="upi-modal__form" onSubmit={handleProceed}>
            <div className="upi-modal__field">
              <label htmlFor="student-name" className="upi-modal__label">Full Name</label>
              <input
                type="text"
                id="student-name"
                className="upi-modal__input"
                placeholder="Enter your full name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="upi-modal__field">
              <label htmlFor="student-email" className="upi-modal__label">Email Address</label>
              <input
                type="email"
                id="student-email"
                className="upi-modal__input"
                placeholder="Enter your email"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                required
              />
            </div>
            <div className="upi-modal__field">
              <label htmlFor="student-phone" className="upi-modal__label">Phone Number</label>
              <input
                type="tel"
                id="student-phone"
                className="upi-modal__input"
                placeholder="Enter your phone number"
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                required
              />
            </div>

            <div className="upi-modal__price-row">
              <span>Total Amount</span>
              <span className="upi-modal__price">₹{amount.toLocaleString()}</span>
            </div>

            <button type="submit" className="btn btn-primary upi-modal__btn" id="proceed-to-pay">
              Proceed to Payment
            </button>
          </form>
        ) : (
          <div className="upi-modal__payment">
            <div className="upi-modal__summary">
              <div className="upi-modal__summary-row">
                <span>Student</span>
                <span>{studentName}</span>
              </div>
              <div className="upi-modal__summary-row">
                <span>Email</span>
                <span>{studentEmail}</span>
              </div>
              <div className="upi-modal__summary-row">
                <span>Phone</span>
                <span>{studentPhone}</span>
              </div>
              <div className="upi-modal__summary-row upi-modal__summary-row--total">
                <span>Total</span>
                <span>₹{amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="upi-modal__upi-section">
              <div className="upi-modal__qr-placeholder">
                <div className="upi-modal__qr-inner">
                  {/* 
                    QR Code placeholder — you can integrate a library like 'qrcode.react' 
                    or replace this with a static QR image for your UPI ID.
                  */}
                  <div className="upi-modal__qr-grid">
                    {Array.from({ length: 81 }).map((_, i) => (
                      <div
                        key={i}
                        className="upi-modal__qr-cell"
                        style={{
                          background: Math.random() > 0.4
                            ? 'var(--color-text-primary)'
                            : 'transparent',
                        }}
                      />
                    ))}
                  </div>
                  <p className="upi-modal__qr-note">
                    Replace with actual QR code
                  </p>
                </div>
              </div>

              <p className="upi-modal__upi-id">
                UPI ID: <strong>{UPI_ID}</strong>
              </p>

              <a href={upiDeepLink} className="btn btn-primary upi-modal__btn" id="pay-with-upi">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                Pay ₹{amount.toLocaleString()} via UPI App
              </a>

              <div className="upi-modal__apps">
                <span className="upi-modal__apps-label">Supported Apps:</span>
                <div className="upi-modal__apps-list">
                  <span className="upi-modal__app">Google Pay</span>
                  <span className="upi-modal__app">PhonePe</span>
                  <span className="upi-modal__app">Paytm</span>
                  <span className="upi-modal__app">BHIM</span>
                </div>
              </div>
            </div>

            <button
              className="upi-modal__back"
              onClick={() => setStep('details')}
              id="back-to-details"
            >
              ← Back to Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UPIModal;
