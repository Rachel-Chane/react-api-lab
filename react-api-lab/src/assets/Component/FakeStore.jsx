import React, { useState } from 'react';

export default function FakeStore() {
  const product = {
    title: "Premium Industrial Grade Double-Axis Sourcing Equipment - Model B-1700",
    rating: 4.9,
    reviewsCount: 312,
    moq: 5, // Minimum Order Quantity
    tiers: [
      { min: 5, max: 49, price: 45.00 },
      { min: 50, max: 199, price: 38.50 },
      { min: 200, max: null, price: 29.99 }
    ],
    leadTime: "10-15 days",
    shippingEst: 250.00
  };

  // State Management
  const [quantity, setQuantity] = useState(product.moq);
  const [selectedPayment, setSelectedPayment] = useState('telebirr');
  const [paymentPhone, setPaymentPhone] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamic Math Formulas
  const getCurrentPrice = (qty) => {
    const tier = product.tiers.find(t => qty >= t.min && (t.max === null || qty <= t.max));
    return tier ? tier.price : product.tiers[0].price;
  };

  const currentUnitPrice = getCurrentPrice(quantity);
  const totalProductPrice = currentUnitPrice * quantity;
  const grandTotal = totalProductPrice + product.shippingEst;
  const isMoqSatisfied = quantity >= product.moq;

  // Step 1: Initiate Payment Flow
  const handleStartOrder = (e) => {
    e.preventDefault();
    if (!isMoqSatisfied) return;

    if (!paymentPhone.trim()) {
      alert("Please enter your account / phone number to proceed with payment.");
      return;
    }

    // Open the authentication modal to simulate a secure transaction gateway
    setIsAuthModalOpen(true);
  };

  // Step 2: Finalize Secure Payment Authentication
  const handleVerifyAuth = (e) => {
    e.preventDefault();
    if (!otpCode.trim()) {
      alert("Please enter the verification code sent to your phone.");
      return;
    }

    setIsProcessing(true);

    // Simulate Payment Provider API validation delays
    setTimeout(() => {
      setIsProcessing(false);
      setIsAuthModalOpen(false);
      alert(`🎉 Payment Successful via ${selectedPayment.toUpperCase()}!\nTotal Paid: $${grandTotal.toFixed(2)}\nOrder dispatched to production queue.`);
      setOtpCode('');
    }, 2000);
  };

  return (
    <div style={styles.container}>
      {/* Visual Product Card Panel */}
      <div style={styles.imageGallery}>
        <div style={styles.mainImage}>
          <span style={{ fontSize: '64px' }}>⚙️</span>
          <p style={{ color: '#666', fontWeight: 'bold', marginTop: '15px' }}>B-1700 Machine Unit</p>
        </div>
        <div style={styles.badgeRow}>
          <span style={styles.taBadge}>🛡️ Trade Assurance</span>
          <span style={styles.verifiedBadge}>✅ Verified Supplier</span>
        </div>
      </div>

      {/* Transaction & Configurations Panel */}
      <div style={styles.detailsPanel}>
        <h1 style={styles.title}>{product.title}</h1>
        
        <div style={styles.ratingRow}>
          <span style={{ color: '#FF7300' }}>⭐⭐⭐⭐⭐</span>
          <span style={styles.ratingText}>{product.rating} ({product.reviewsCount} wholesale reviews)</span>
        </div>

        {/* Dynamic Wholesale Tiers */}
        <div style={styles.tierGrid}>
          {product.tiers.map((tier, index) => {
            const isCurrent = quantity >= tier.min && (tier.max === null || quantity <= tier.max);
            return (
              <div key={index} style={{ ...styles.tierCard, ...(isCurrent ? styles.activeTierCard : {}) }}>
                <div style={styles.tierPrice}>${tier.price.toFixed(2)}</div>
                <div style={styles.tierRange}>
                  {tier.max ? `${tier.min}-${tier.max} pcs` : `${tier.min}+ pcs`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Purchase Interface Container Form */}
        <form onSubmit={handleStartOrder} style={styles.purchaseForm}>
          
          {/* Item Counter Group */}
          <div style={styles.formRow}>
            <label style={styles.fieldLabel}>Order Quantity:</label>
            <div style={styles.counterGroup}>
              <button 
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                style={styles.counterBtn}
              >-</button>
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={styles.counterInput}
              />
              <button 
                type="button"
                onClick={() => setQuantity(quantity + 1)} 
                style={styles.counterBtn}
              >+</button>
            </div>
            {!isMoqSatisfied && (
              <span style={styles.errorText}>Minimum Order Limit: {product.moq} pcs</span>
            )}
          </div>

          {/* Payment Method Selector Grid */}
          <div style={styles.formRow}>
            <label style={styles.fieldLabel}>Select Local Payment Method:</label>
            <div style={styles.paymentGrid}>
              <label style={{...styles.paymentOption, ...(selectedPayment === 'telebirr' ? styles.activePaymentOption : {})}}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="telebirr" 
                  checked={selectedPayment === 'telebirr'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  style={styles.radioHidden}
                />
                📱 Telebirr
              </label>

              <label style={{...styles.paymentOption, ...(selectedPayment === 'cbebirr' ? styles.activePaymentOption : {})}}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="cbebirr" 
                  checked={selectedPayment === 'cbebirr'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  style={styles.radioHidden}
                />
                🏦 CBE Birr
              </label>

              <label style={{...styles.paymentOption, ...(selectedPayment === 'cbebank' ? styles.activePaymentOption : {})}}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="cbebank" 
                  checked={selectedPayment === 'cbebank'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  style={styles.radioHidden}
                />
                🏛️ CBE Bank Transfer
              </label>
            </div>
          </div>

          {/* Payment Identification Field */}
          <div style={styles.formRow}>
            <label style={styles.fieldLabel}>
              {selectedPayment === 'cbebank' ? 'Enter Bank Account Number:' : 'Enter Registered Mobile Number:'}
            </label>
            <input 
              type="text" 
              placeholder={selectedPayment === 'cbebank' ? '1000...' : '09... or 07...'} 
              value={paymentPhone}
              onChange={(e) => setPaymentPhone(e.target.value)}
              style={styles.textInput}
              required
            />
          </div>

          {/* Cost Allocation Matrix Breakdown */}
          <div style={styles.priceBreakdown}>
            <div style={styles.breakdownRow}>
              <span>Subtotal Supply Cost:</span>
              <span>${totalProductPrice.toFixed(2)}</span>
            </div>
            <div style={styles.breakdownRow}>
              <span>Freight Handling Fee:</span>
              <span>${product.shippingEst.toFixed(2)}</span>
            </div>
            <hr style={{ borderColor: '#eee', margin: '10px 0' }} />
            <div style={{ ...styles.breakdownRow, fontWeight: 'bold', fontSize: '18px' }}>
              <span>Total Payment Valuation:</span>
              <span style={{ color: '#FF7300' }}>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Core Master Action Checkout Button */}
          <button 
            type="submit" 
            style={{ 
              ...styles.ctaButton, 
              ...(!isMoqSatisfied ? styles.disabledBtn : {})
            }}
            disabled={!isMoqSatisfied}
          >
            Start Secure Order
          </button>
        </form>
      </div>

      {/* SECURE AUTHENTICATION MODAL (OTP OVERLAY) */}
      {isAuthModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>🔒 Secure Authentication Gateway</h3>
            <p style={styles.modalText}>
              A verification security token code has been transmitted to your 
              <strong> {selectedPayment.toUpperCase()}</strong> account <strong>({paymentPhone})</strong>.
            </p>
            
            <form onSubmit={handleVerifyAuth}>
              <div style={{ marginBottom: '20px' }}>
                <input 
                  type="text" 
                  placeholder="Enter 6-Digit OTP Code" 
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  style={styles.otpInput}
                  maxLength={6}
                  required
                />
              </div>

              <div style={styles.modalBtnGroup}>
                <button 
                  type="button" 
                  onClick={() => setIsAuthModalOpen(false)} 
                  style={styles.modalCancelBtn}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={styles.modalConfirmBtn}
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Verifying...' : 'Confirm Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Integrated B2B Layout Design Styles
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '30px',
    maxWidth: '1050px',
    margin: '20px auto',
    padding: '25px',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    position: 'relative'
  },
  imageGallery: {
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  mainImage: {
    height: '350px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #e9ecef'
  },
  badgeRow: {
    display: 'flex',
    gap: '10px'
  },
  taBadge: {
    backgroundColor: '#e6f2ff',
    color: '#0066cc',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  verifiedBadge: {
    backgroundColor: '#eafaf1',
    color: '#2ecc71',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  detailsPanel: {
    flex: '1 2 550px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  title: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#222',
    margin: 0,
    lineHeight: '1.3'
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px'
  },
  ratingText: { color: '#666' },
  tierGrid: {
    display: 'flex',
    gap: '12px',
    backgroundColor: '#fdf7f2',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #ffe3cf'
  },
  tierCard: {
    flex: 1,
    padding: '10px',
    textAlign: 'center',
    backgroundColor: '#fff',
    border: '1px solid #dee2e6',
    borderRadius: '6px'
  },
  activeTierCard: {
    borderColor: '#FF7300',
    backgroundColor: '#fffbf7',
    boxShadow: '0 0 6px rgba(255,115,0,0.15)'
  },
  tierPrice: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#FF7300'
  },
  tierRange: {
    fontSize: '12px',
    color: '#666',
    marginTop: '4px'
  },
  purchaseForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    backgroundColor: '#fbfbfb',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #eee'
  },
  formRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  fieldLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#444'
  },
  counterGroup: {
    display: 'flex',
    alignItems: 'center',
    width: 'fit-content',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    backgroundColor: '#fff',
    overflow: 'hidden'
  },
  counterBtn: {
    width: '40px',
    height: '38px',
    backgroundColor: '#f8f9fa',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  counterInput: {
    width: '70px',
    height: '38px',
    textAlign: 'center',
    borderTop: 'none',
    borderBottom: 'none',
    borderLeft: '1px solid #ced4da',
    borderRight: '1px solid #ced4da',
    fontSize: '15px',
    outline: 'none'
  },
  paymentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '10px'
  },
  paymentOption: {
    padding: '12px',
    border: '1px solid #ced4da',
    borderRadius: '6px',
    textAlign: 'center',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    backgroundColor: '#fff',
    transition: 'all 0.2s'
  },
  activePaymentOption: {
    borderColor: '#FF7300',
    color: '#FF7300',
    backgroundColor: '#FFF5EE',
    fontWeight: 'bold'
  },
  radioHidden: {
    display: 'none'
  },
  textInput: {
    padding: '10px 12px',
    fontSize: '15px',
    borderRadius: '6px',
    border: '1px solid #ced4da',
    outline: 'none',
    backgroundColor: '#fff'
  },
  errorText: {
    color: '#dc3545',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  priceBreakdown: {
    backgroundColor: '#fff',
    padding: '15px',
    borderRadius: '6px',
    border: '1px solid #eaedf1',
    fontSize: '14px'
  },
  breakdownRow: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '5px 0',
    color: '#555'
  },
  ctaButton: {
    width: '100%',
    padding: '15px',
    fontSize: '16px',
    fontWeight: 'bold',
    backgroundColor: '#FF7300',
    color: '#fff',
    borderRadius: '25px',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'center',
    boxShadow: '0 4px 10px rgba(255,115,0,0.2)'
  },
  disabledBtn: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed',
    boxShadow: 'none'
  },
  // MODAL GATEWAY OVERLAY STYLES
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(3px)'
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    maxWidth: '420px',
    width: '90%',
    boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
    textAlign: 'center'
  },
  modalTitle: {
    margin: '0 0 15px 0',
    fontSize: '18px',
    color: '#212529'
  },
  modalText: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.5',
    marginBottom: '20px'
  },
  otpInput: {
    width: '80%',
    padding: '12px',
    fontSize: '20px',
    letterSpacing: '6px',
    textAlign: 'center',
    borderRadius: '8px',
    border: '2px solid #ced4da',
    outline: 'none',
    fontWeight: 'bold'
  },
  modalBtnGroup: {
    display: 'flex',
    gap: '12px'
  },
  modalCancelBtn: {
    flex: 1,
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ced4da',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontWeight: '600'
  },
  modalConfirmBtn: {
    flex: 2,
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#28a745',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};