// Payment Integration Utility
// Clean mock payment system without external dependencies

export interface PaymentConfig {
  amount: number;
  currency: string;
  customer: {
    email: string;
    phone_number: string;
    name: string;
  };
  meta?: any;
}

export interface PaymentResponse {
  status: 'successful' | 'cancelled' | 'failed';
  tx_ref: string;
  transaction_id: string;
  amount: number;
  currency: string;
  customer: {
    email: string;
    name: string;
  };
  meta: any;
}

// Payment Configuration
export const PAYMENT_CONFIG = {
  currency: 'NGN',
  supportedMethods: ['card', 'banktransfer', 'ussd'],
  minAmount: 100,
  maxAmount: 100000000,
  processingTime: 3000, // 3 seconds
};

// Generate unique transaction reference
export const generateTransactionRef = (prefix: string = 'WALLET') => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

// Validate payment amount
export const validatePaymentAmount = (amount: number): { isValid: boolean; error?: string } => {
  if (!amount || amount <= 0) {
    return { isValid: false, error: 'Amount must be greater than 0' };
  }
  
  if (amount < PAYMENT_CONFIG.minAmount) {
    return { isValid: false, error: `Minimum amount is ₦${PAYMENT_CONFIG.minAmount.toLocaleString()}` };
  }
  
  if (amount > PAYMENT_CONFIG.maxAmount) {
    return { isValid: false, error: `Maximum amount is ₦${PAYMENT_CONFIG.maxAmount.toLocaleString()}` };
  }
  
  return { isValid: true };
};

// Initialize payment (mock implementation)
export const initializePayment = async (
  amount: number,
  customerEmail: string,
  customerName: string,
  customerPhone: string,
  onSuccess: (response: PaymentResponse) => void,
  onClose: () => void,
  onError?: (error: any) => void
): Promise<void> => {
  console.log('🚀 Initializing payment for ₦' + amount.toLocaleString());
  console.log('📧 Customer:', { email: customerEmail, name: customerName, phone: customerPhone });
  
  try {
    // Validate amount
    const validation = validatePaymentAmount(amount);
    if (!validation.isValid) {
      console.error('❌ Invalid payment amount:', validation.error);
      onError?.(validation.error || 'Invalid payment amount');
      return;
    }

    // Show payment modal
    const modalResult = await showPaymentModal(amount, customerEmail, customerName, customerPhone);
    
    if (modalResult.status === 'successful') {
      console.log('✅ Payment successful:', modalResult);
      onSuccess(modalResult);
    } else if (modalResult.status === 'cancelled') {
      console.log('🚫 Payment cancelled by user');
      onClose();
    } else {
      console.error('❌ Payment failed:', modalResult);
      onError?.(modalResult);
    }
    
  } catch (error) {
    console.error('❌ Error initializing payment:', error);
    onError?.(error);
  }
};

// Show payment modal (mock implementation)
const showPaymentModal = (amount: number, email: string, name: string, phone: string): Promise<PaymentResponse> => {
  return new Promise((resolve) => {
    // Create modal container
    const modal = document.createElement('div');
    modal.id = 'payment-modal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background: #1e293b;
      border-radius: 12px;
      padding: 32px;
      max-width: 400px;
      width: 90%;
      color: white;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
    `;

    modalContent.innerHTML = `
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #10b981, #06b6d4); border-radius: 12px; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold;">
          ₦
        </div>
        <h2 style="margin: 0 0 8px; font-size: 24px; font-weight: 600;">Payment Required</h2>
        <p style="margin: 0; color: #94a3b8; font-size: 14px;">Complete your wallet funding</p>
      </div>
      
      <div style="background: #334155; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94a3b8;">Amount:</span>
          <span style="font-weight: 600; font-size: 18px;">₦${amount.toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94a3b8;">Customer:</span>
          <span>${name}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: #94a3b8;">Email:</span>
          <span>${email}</span>
        </div>
      </div>
      
      <div style="margin-bottom: 24px;">
        <h3 style="margin: 0 0 12px; font-size: 16px; font-weight: 500;">Payment Method</h3>
        <div style="display: grid; gap: 8px;">
          <button id="card-payment" style="background: #334155; border: 2px solid #475569; border-radius: 8px; padding: 12px; color: white; cursor: pointer; text-align: left; transition: all 0.2s;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">💳</span>
              <div>
                <div style="font-weight: 500;">Credit/Debit Card</div>
                <div style="font-size: 12px; color: #94a3b8;">Visa, Mastercard, Verve</div>
              </div>
            </div>
          </button>
          <button id="bank-payment" style="background: #334155; border: 2px solid #475569; border-radius: 8px; padding: 12px; color: white; cursor: pointer; text-align: left; transition: all 0.2s;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">🏦</span>
              <div>
                <div style="font-weight: 500;">Bank Transfer</div>
                <div style="font-size: 12px; color: #94a3b8;">Direct bank transfer</div>
              </div>
            </div>
          </button>
          <button id="ussd-payment" style="background: #334155; border: 2px solid #475569; border-radius: 8px; padding: 12px; color: white; cursor: pointer; text-align: left; transition: all 0.2s;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">📱</span>
              <div>
                <div style="font-weight: 500;">USSD</div>
                <div style="font-size: 12px; color: #94a3b8;">Mobile banking codes</div>
              </div>
            </div>
          </button>
        </div>
      </div>
      
      <div style="display: flex; gap: 12px;">
        <button id="cancel-payment" style="flex: 1; background: #475569; border: none; border-radius: 8px; padding: 12px; color: white; cursor: pointer; font-weight: 500; transition: background 0.2s;">
          Cancel
        </button>
        <button id="proceed-payment" style="flex: 1; background: linear-gradient(135deg, #10b981, #06b6d4); border: none; border-radius: 8px; padding: 12px; color: white; cursor: pointer; font-weight: 500; transition: opacity 0.2s;">
          Proceed
        </button>
      </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Add event listeners
    let selectedMethod = 'card';
    
    const updateSelection = (method: string) => {
      selectedMethod = method;
      document.querySelectorAll('#card-payment, #bank-payment, #ussd-payment').forEach(btn => {
        (btn as HTMLElement).style.borderColor = '#475569';
        (btn as HTMLElement).style.background = '#334155';
      });
      const selectedBtn = document.getElementById(`${method}-payment`);
      if (selectedBtn) {
        selectedBtn.style.borderColor = '#10b981';
        selectedBtn.style.background = '#1e293b';
      }
    };

    document.getElementById('card-payment')?.addEventListener('click', () => updateSelection('card'));
    document.getElementById('bank-payment')?.addEventListener('click', () => updateSelection('bank'));
    document.getElementById('ussd-payment')?.addEventListener('click', () => updateSelection('ussd'));
    
    document.getElementById('cancel-payment')?.addEventListener('click', () => {
      document.body.removeChild(modal);
      resolve({
        status: 'cancelled',
        tx_ref: generateTransactionRef(),
        transaction_id: `TXN-${Date.now()}`,
        amount,
        currency: PAYMENT_CONFIG.currency,
        customer: { email, name },
        meta: { method: selectedMethod, cancelled: true }
      });
    });

    document.getElementById('proceed-payment')?.addEventListener('click', async () => {
      // Show processing state
      const proceedBtn = document.getElementById('proceed-payment') as HTMLButtonElement;
      proceedBtn.textContent = 'Processing...';
      proceedBtn.disabled = true;
      proceedBtn.style.opacity = '0.7';

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, PAYMENT_CONFIG.processingTime));

      // Simulate success (90% success rate)
      const isSuccess = Math.random() > 0.1;
      
      document.body.removeChild(modal);
      
      if (isSuccess) {
        resolve({
          status: 'successful',
          tx_ref: generateTransactionRef(),
          transaction_id: `TXN-${Date.now()}`,
          amount,
          currency: PAYMENT_CONFIG.currency,
          customer: { email, name },
          meta: { method: selectedMethod, source: 'mock_payment' }
        });
      } else {
        resolve({
          status: 'failed',
          tx_ref: generateTransactionRef(),
          transaction_id: `TXN-${Date.now()}`,
          amount,
          currency: PAYMENT_CONFIG.currency,
          customer: { email, name },
          meta: { method: selectedMethod, error: 'payment_failed' }
        });
      }
    });

    // Initial selection
    updateSelection('card');
  });
};

// Mock payment for testing (legacy support)
export const mockPayment = (
  amount: number,
  onSuccess: (response: PaymentResponse) => void,
  onClose: () => void
) => {
  console.log('🎭 Mock payment initiated for ₦' + amount.toLocaleString());
  
  // Simulate payment processing
  setTimeout(() => {
    // Simulate successful payment 80% of the time
    if (Math.random() > 0.2) {
      const mockResponse: PaymentResponse = {
        status: 'successful',
        tx_ref: generateTransactionRef(),
        transaction_id: `TXN-${Date.now()}`,
        amount,
        currency: PAYMENT_CONFIG.currency,
        customer: {
          email: 'abubakar.suleiman@example.com',
          name: 'Abubakar Suleiman',
        },
        meta: {
          source: 'mock',
          test: true,
        },
      };
      
      onSuccess(mockResponse);
    } else {
      // Simulate failed payment
      onClose();
      alert('Payment failed. Please try again.');
    }
  }, 3000);
};

// Get payment methods available
export const getAvailablePaymentMethods = () => {
  return [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, Verve',
      icon: '💳',
    },
    {
      id: 'banktransfer',
      name: 'Bank Transfer',
      description: 'Direct bank transfer',
      icon: '🏦',
    },
    {
      id: 'ussd',
      name: 'USSD',
      description: 'Mobile banking codes',
      icon: '📱',
    },
  ];
};

// Format amount for display
export const formatAmount = (amount: number, currency: string = 'NGN') => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Get payment status color
export const getPaymentStatusColor = (status: string) => {
  switch (status) {
    case 'successful':
      return 'bg-emerald-500/20 text-emerald-400';
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-400';
    case 'failed':
      return 'bg-red-500/20 text-red-400';
    case 'cancelled':
      return 'bg-slate-500/20 text-slate-400';
    default:
      return 'bg-slate-500/20 text-slate-400';
  }
};

// Get payment status icon
export const getPaymentStatusIcon = (status: string) => {
  switch (status) {
    case 'successful':
      return '✅';
    case 'pending':
      return '⏳';
    case 'failed':
      return '❌';
    case 'cancelled':
      return '🚫';
    default:
      return '❓';
  }
};

// Test payment integration
export const testPaymentIntegration = (): Promise<boolean> => {
  return new Promise(async (resolve) => {
    try {
      console.log('🧪 Testing payment integration...');
      
      const testResult = await showPaymentModal(100, 'usman.ibrahim@example.com', 'Usman Ibrahim', '+2348000000000');
      console.log('🧪 Test payment result:', testResult);
      
      resolve(testResult.status === 'successful');
    } catch (error) {
      console.error('❌ Test failed with error:', error);
      resolve(false);
    }
  });
};

// Legacy compatibility exports
export const initializeFlutterwavePayment = initializePayment;
export const mockFlutterwavePayment = mockPayment;
export const testFlutterwaveIntegration = testPaymentIntegration;
export const isFlutterwaveAvailable = () => true;
export const FLUTTERWAVE_TEST_CONFIG = PAYMENT_CONFIG;

export default {
  initializePayment,
  initializeFlutterwavePayment, // Legacy compatibility
  mockPayment,
  mockFlutterwavePayment, // Legacy compatibility
  getAvailablePaymentMethods,
  formatAmount,
  validatePaymentAmount,
  getPaymentStatusColor,
  getPaymentStatusIcon,
  generateTransactionRef,
  PAYMENT_CONFIG,
  FLUTTERWAVE_TEST_CONFIG, // Legacy compatibility
  isFlutterwaveAvailable, // Legacy compatibility
  testPaymentIntegration,
  testFlutterwaveIntegration, // Legacy compatibility
};
