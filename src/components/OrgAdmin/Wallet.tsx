import React, { useState, useEffect } from 'react';
import { 
  Wallet as WalletIcon, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Eye, 
  Clock, 
  CheckCircle, 
  XCircle,
  RefreshCw,
  Filter,
  Search,
  Bug
} from 'lucide-react';
import GlassCard from '../GlassCard';
import { WalletTransaction, Transaction } from '../../types';
import { 
  initializePayment, 
  mockPayment, 
  validatePaymentAmount,
  formatAmount,
  getAvailablePaymentMethods,
  isFlutterwaveAvailable,
  PAYMENT_CONFIG,
  testPaymentIntegration
} from '../../utils/flutterwave';

const Wallet: React.FC = () => {
  const [balance, setBalance] = useState(45200000); // ₦45.2M
  const [showFundingModal, setShowFundingModal] = useState(false);
  const [fundingAmount, setFundingAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'funding'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'successful' | 'pending' | 'failed'>('all');
  const [paymentMethod, setPaymentMethod] = useState('flutterwave');
  const [showDebug, setShowDebug] = useState(false);

  // Mock transaction data
  const [transactions, setTransactions] = useState<WalletTransaction[]>([
    {
      id: '1',
      amount: 10000000,
      type: 'credit',
      description: 'Wallet funding via Flutterwave',
      reference: 'FLW-REF-001',
      status: 'successful',
      createdAt: '2024-01-15T10:30:00Z',
    },
    {
      id: '2',
      amount: 5000000,
      type: 'debit',
      description: 'Disbursement to Small Business Grant',
      reference: 'DISB-001',
      status: 'successful',
      createdAt: '2024-01-14T14:20:00Z',
    },
    {
      id: '3',
      amount: 15000000,
      type: 'credit',
      description: 'Wallet funding via Flutterwave',
      reference: 'FLW-REF-002',
      status: 'successful',
      createdAt: '2024-01-12T09:15:00Z',
    },
    {
      id: '4',
      amount: 8000000,
      type: 'debit',
      description: 'Disbursement to Youth Employment Scheme',
      reference: 'DISB-002',
      status: 'pending',
      createdAt: '2024-01-11T16:45:00Z',
    },
    {
      id: '5',
      amount: 20000000,
      type: 'credit',
      description: 'Wallet funding via Flutterwave',
      reference: 'FLW-REF-003',
      status: 'failed',
      createdAt: '2024-01-10T11:30:00Z',
    },
  ]);

  const handlePaymentCallback = (response: any) => {
    if (response.status === 'successful') {
      // Add successful transaction
      const newTransaction: WalletTransaction = {
        id: Date.now().toString(),
        amount: parseFloat(fundingAmount),
        type: 'credit',
        description: 'Wallet funding via Flutterwave',
        reference: response.tx_ref || response.transaction_id,
        status: 'successful',
        createdAt: new Date().toISOString(),
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      setBalance(prev => prev + parseFloat(fundingAmount));
      setShowFundingModal(false);
      setFundingAmount('');
      setIsProcessing(false);
      
      alert(`Wallet funded successfully with ${formatAmount(parseFloat(fundingAmount))}`);
    } else {
      // Add failed transaction
      const newTransaction: WalletTransaction = {
        id: Date.now().toString(),
        amount: parseFloat(fundingAmount),
        type: 'credit',
        description: 'Wallet funding via Flutterwave (Failed)',
        reference: response.tx_ref || response.transaction_id,
        status: 'failed',
        createdAt: new Date().toISOString(),
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      setIsProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  const initiatePayment = () => {
    if (!fundingAmount || parseFloat(fundingAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    // Validate payment amount
    const validation = validatePaymentAmount(parseFloat(fundingAmount));
    if (!validation.isValid) {
      alert(validation.error);
      return;
    }

    setIsProcessing(true);
    
    if (paymentMethod === 'flutterwave') {
      // Use real payment integration
      try {
        console.log('🚀 Starting payment...');
        initializePayment(
          parseFloat(fundingAmount),
          'org@example.com', // Replace with actual user email
          'Abubakar Suleiman', // Replace with actual user name
          '+2348000000000', // Replace with actual user phone
          handlePaymentCallback,
          () => {
            console.log('Payment modal closed');
            setIsProcessing(false);
          },
          (error: any) => {
            console.error('Payment error:', error);
            setIsProcessing(false);
            alert('Payment failed. Please try again.');
          }
        );
      } catch (error) {
        console.error('Failed to initialize payment:', error);
        // Fallback to mock payment for testing
        alert('Payment unavailable, using test mode');
        mockPayment(
          parseFloat(fundingAmount),
          handlePaymentCallback,
          () => {
            setIsProcessing(false);
          }
        );
      }
    } else {
      // Mock payment for other methods
      mockPayment(
        parseFloat(fundingAmount),
        handlePaymentCallback,
        () => {
          setIsProcessing(false);
        }
      );
    }
  };

  // Test Flutterwave availability
  const testFlutterwave = () => {
    const isAvailable = isFlutterwaveAvailable();
    console.log('Flutterwave available:', isAvailable);
    
    // Test the actual function call
    if (isAvailable) {
      try {
        console.log('🧪 Testing Flutterwave function directly...');
        const testConfig = {
          publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
          txRef: 'TEST-' + Date.now(),
          amount: 100,
          currency: 'NGN',
          country: 'NG',
          paymentOptions: 'card',
          redirectURL: window.location.origin + '/wallet',
          // Enhanced meta fields
          meta: {
            source: 'disbursify',
            purpose: 'testing',
            timestamp: Date.now(),
            consumer_id: 'disbursify_user',
            consumer_mac: '92a3-912ba-1192a'
          },
          hosted_payment_page: false,
          customer: {
            email: 'usman.ibrahim@example.com',
            phone_number: '+2348000000000',
            name: 'Usman Ibrahim',
          },
          customizations: {
            title: 'Test Payment',
            description: 'Testing Flutterwave',
            logo: 'https://via.placeholder.com/100x100',
          },
          callback: (response: any) => {
            console.log('🧪 Test payment response:', response);
            alert('Test payment completed! Check console for details.');
          },
          onClose: () => {
            console.log('🧪 Test payment modal closed');
            alert('Test payment modal was closed');
          },
        };
        
        console.log('🧪 Test config:', testConfig);
        const result = (window as any).FlutterwaveCheckout(testConfig);
        console.log('🧪 Test FlutterwaveCheckout called, result:', result);
        
        // Check if modal opened
        setTimeout(() => {
          const flutterwaveElements = document.querySelectorAll('[id*="flutterwave"], [class*="flutterwave"], [id*="fw"], [class*="fw"]');
          console.log('🧪 Flutterwave elements in DOM:', flutterwaveElements.length);
          
          // Also check for iframes and modals
          const iframes = document.querySelectorAll('iframe');
          const modals = document.querySelectorAll('[class*="modal"], [class*="popup"], [class*="overlay"]');
          console.log('🧪 Alternative elements found:', { iframes: iframes.length, modals: modals.length });
          
          if (flutterwaveElements.length === 0 && iframes.length === 0 && modals.length === 0) {
            alert('⚠️ Test: No Flutterwave elements found in DOM after 3 seconds');
          } else {
            alert('✅ Test: Flutterwave elements found in DOM');
          }
        }, 3000);
        
      } catch (error) {
        console.error('🧪 Test failed:', error);
        alert('Test failed: ' + error);
      }
    } else {
      alert(`Flutterwave available: ${isAvailable ? 'YES' : 'NO'}`);
    }
  };

  // Test different Flutterwave configurations
  const testFlutterwaveConfigurations = () => {
    if (!isFlutterwaveAvailable()) {
      alert('Flutterwave not available for testing');
      return;
    }

    console.log('🧪 Testing different Flutterwave configurations...');
    
    const configs = [
      {
        name: 'Basic Config',
        config: {
          publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
          txRef: 'TEST-' + Date.now(),
          amount: 100,
          currency: 'NGN',
          country: 'NG',
          paymentOptions: 'card',
          customer: {
            email: 'fatima.hassan@example.com',
            phone_number: '+2348000000000',
            name: 'Fatima Hassan',
          },
          callback: (response: any) => console.log('Basic config callback:', response),
          onClose: () => console.log('Basic config closed'),
        }
      },
      {
        name: 'Full Config with Meta',
        config: {
          publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
          txRef: 'TEST-' + Date.now(),
          amount: 100,
          currency: 'NGN',
          country: 'NG',
          paymentOptions: 'card',
          redirectURL: window.location.origin + '/wallet',
          meta: {
            source: 'disbursify',
            purpose: 'testing',
            timestamp: Date.now(),
            consumer_id: 'disbursify_user',
            consumer_mac: '92a3-912ba-1192a'
          },
          hosted_payment_page: false,
          customer: {
            email: 'musa.abdullahi@example.com',
            phone_number: '+2348000000000',
            name: 'Musa Abdullahi',
          },
          customizations: {
            title: 'Test Payment',
            description: 'Testing Flutterwave',
            logo: 'https://via.placeholder.com/100x100',
          },
          callback: (response: any) => console.log('Full config callback:', response),
          onClose: () => console.log('Full config closed'),
        }
      },
      {
        name: 'Hosted Payment Page',
        config: {
          publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
          txRef: 'TEST-' + Date.now(),
          amount: 100,
          currency: 'NGN',
          country: 'NG',
          paymentOptions: 'card',
          redirectURL: window.location.origin + '/wallet',
          hosted_payment_page: true,
          customer: {
            email: 'aisha.ahmad@example.com',
            phone_number: '+2348000000000',
            name: 'Aisha Ahmad',
          },
          callback: (response: any) => console.log('Hosted config callback:', response),
          onClose: () => console.log('Hosted config closed'),
        }
      }
    ];

    let currentIndex = 0;
    
    const testNextConfig = () => {
      if (currentIndex >= configs.length) {
        alert('All configurations tested. Check console for results.');
        return;
      }

      const { name, config } = configs[currentIndex];
      console.log(`🧪 Testing configuration: ${name}`, config);
      
      try {
        const result = (window as any).FlutterwaveCheckout(config);
        console.log(`🧪 ${name} result:`, result);
        
        // Check if modal opened
        setTimeout(() => {
          const elements = document.querySelectorAll('[id*="flutterwave"], [class*="flutterwave"], [id*="fw"], [class*="fw"], iframe, [class*="modal"]');
          console.log(`🧪 ${name} elements found:`, elements.length);
          
          if (elements.length > 0) {
            alert(`✅ ${name}: SUCCESS - Elements found in DOM`);
          } else {
            alert(`❌ ${name}: FAILED - No elements found`);
          }
          
          currentIndex++;
          testNextConfig();
        }, 3000);
        
      } catch (error) {
        console.error(`🧪 ${name} failed:`, error);
        alert(`❌ ${name}: ERROR - ${(error as Error).message}`);
        currentIndex++;
        testNextConfig();
      }
    };

    testNextConfig();
  };

  // Test script loading (manual test function)
  const testScriptLoading = () => {
    console.log('🧪 Testing script loading...');
    
    // Check if script is in HTML
    const htmlScript = document.querySelector('script[src*="checkout.flutterwave.com"]');
    console.log('HTML script:', htmlScript);
    
    // Check if script is in DOM
    const domScript = document.getElementById('flutterwave-script');
    console.log('DOM script:', domScript);
    
    // Check window object
    console.log('Window FlutterwaveCheckout:', typeof (window as any).FlutterwaveCheckout);
    console.log('Window object keys:', Object.keys(window).filter(key => key.toLowerCase().includes('flutter')));
    
    // Check for any Flutterwave related elements
    const allScripts = document.querySelectorAll('script');
    const flutterwaveScripts = Array.from(allScripts).filter(script => 
      script.src && script.src.includes('flutterwave')
    );
    console.log('All Flutterwave scripts found:', flutterwaveScripts);
    
    // Check if script is actually loaded
    if (htmlScript) {
      const scriptElement = htmlScript as HTMLScriptElement;
      console.log('Script src:', scriptElement.src);
      console.log('Script async:', scriptElement.async);
      console.log('Script defer:', scriptElement.defer);
    }
    
    // Test if Flutterwave function actually works
    if (typeof (window as any).FlutterwaveCheckout === 'function') {
      console.log('🧪 Testing if FlutterwaveCheckout function is actually functional...');
      
      try {
        // Try to call the function with minimal config to see if it responds
        const testResult = (window as any).FlutterwaveCheckout({
          publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
          txRef: 'TEST-' + Date.now(),
          amount: 100,
          currency: 'NGN',
          country: 'NG',
          customer: {
            email: 'test@example.com',
            phone_number: '+2348000000000',
            name: 'Test User',
          },
          callback: () => console.log('🧪 Function test callback received'),
          onClose: () => console.log('🧪 Function test onClose received'),
        });
        
        console.log('🧪 Function test result:', testResult);
        
        if (testResult && typeof testResult === 'object') {
          console.log('✅ FlutterwaveCheckout function is working and returned object');
        } else if (testResult === false) {
          console.log('⚠️ FlutterwaveCheckout returned false - configuration issue');
        } else {
          console.log('❓ FlutterwaveCheckout returned unexpected result:', testResult);
        }
        
      } catch (error) {
        console.error('🧪 Function test failed with error:', error);
      }
    }
    
    // Test network request (this will show CORS error if present)
    fetch('https://checkout.flutterwave.com/v3.js', { method: 'HEAD' })
      .then(response => {
        console.log('Flutterwave script accessible:', response.ok);
        console.log('Response status:', response.status);
      })
      .catch(error => {
        console.error('Flutterwave script not accessible:', error);
      });
    
    alert('Check console for comprehensive script loading details');
  };

  // Test if Flutterwave can actually open payment modal
  const testFlutterwaveModal = () => {
    if (!isFlutterwaveAvailable()) {
      alert('Flutterwave not available for testing');
      return;
    }

    console.log('🧪 Testing if Flutterwave can actually open payment modal...');
    
    // Use the exact same config as the real payment
    const testConfig = {
      publicKey: 'FLWPUBK_TEST-42ac65a40a1a518e2e44488fa1363574-X',
      txRef: 'MODAL-TEST-' + Date.now(),
      amount: 100,
      currency: 'NGN',
      country: 'NG',
      paymentOptions: 'card',
      redirectURL: window.location.origin + '/wallet',
      meta: {
        source: 'disbursify',
        purpose: 'modal_testing',
        timestamp: Date.now(),
        consumer_id: 'disbursify_user',
        consumer_mac: '92a3-912ba-1192a'
      },
      hosted_payment_page: false,
      customer: {
        email: 'zainab.maryam@example.com',
        phone_number: '+2348000000000',
        name: 'Zainab Maryam',
      },
      customizations: {
        title: 'Modal Test Payment',
        description: 'Testing if Flutterwave modal actually opens',
        logo: 'https://via.placeholder.com/100x100',
      },
      callback: (response: any) => {
        console.log('🧪 Modal test callback received:', response);
        alert('✅ Modal test SUCCESS - Payment callback received!');
      },
      onClose: () => {
        console.log('🧪 Modal test modal closed');
        alert('ℹ️ Modal test modal was closed');
      },
    };

    console.log('🧪 Modal test config:', testConfig);
    
    try {
      const result = (window as any).FlutterwaveCheckout(testConfig);
      console.log('🧪 Modal test FlutterwaveCheckout result:', result);
      
      if (result === false) {
        alert('❌ Modal test FAILED - FlutterwaveCheckout returned false');
        return;
      }
      
      // Monitor DOM for Flutterwave elements
      let attempts = 0;
      const maxAttempts = 30; // 15 seconds
      
      const checkForModal = () => {
        attempts++;
        console.log(`🧪 Modal test check attempt ${attempts}/${maxAttempts}`);
        
        // Check for various Flutterwave elements
        const flutterwaveElements = document.querySelectorAll('[id*="flutterwave"], [class*="flutterwave"], [id*="fw"], [class*="fw"]');
        const iframes = document.querySelectorAll('iframe');
        const modals = document.querySelectorAll('[class*="modal"], [class*="popup"], [class*="overlay"], [class*="dialog"]');
        const overlays = document.querySelectorAll('[class*="overlay"], [class*="backdrop"]');
        
        console.log('🧪 Modal test elements found:', {
          flutterwave: flutterwaveElements.length,
          iframes: iframes.length,
          modals: modals.length,
          overlays: overlays.length
        });
        
        if (flutterwaveElements.length > 0 || iframes.length > 0 || modals.length > 0 || overlays.length > 0) {
          console.log('✅ Modal test SUCCESS - Flutterwave elements found in DOM!');
          alert('✅ Modal test SUCCESS - Flutterwave modal opened!');
          return;
        }
        
        if (attempts >= maxAttempts) {
          console.log('❌ Modal test FAILED - No Flutterwave elements found after 15 seconds');
          alert('❌ Modal test FAILED - No Flutterwave modal opened after 15 seconds');
          return;
        }
        
        setTimeout(checkForModal, 500);
      };
      
      // Start checking after 1 second
      setTimeout(checkForModal, 1000);
      
    } catch (error) {
      console.error('🧪 Modal test failed with error:', error);
      alert('❌ Modal test ERROR - ' + (error as Error).message);
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || transaction.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'successful':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'failed':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'credit':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'debit':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'credit':
        return <Plus className="h-5 w-5" />;
      case 'debit':
        return <TrendingDown className="h-5 w-5" />;
      default:
        return <Eye className="h-5 w-5" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'successful':
        return <CheckCircle className="h-4 w-4 text-emerald-400" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-400" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-400" />;
      default:
        return <Eye className="h-4 w-4 text-slate-400" />;
    }
  };

  const exportTransactions = () => {
    const csvContent = [
      ['Date', 'Description', 'Reference', 'Amount', 'Type', 'Status'],
      ...filteredTransactions.map(t => [
        new Date(t.createdAt).toLocaleDateString(),
        t.description,
        t.reference,
        formatAmount(t.amount),
        t.type,
        t.status
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wallet-transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const paymentMethods = getAvailablePaymentMethods();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Wallet Management</h1>
          <p className="text-slate-400 mt-1">Manage your organization's wallet and transactions</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="flex items-center space-x-2 px-3 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-slate-300 rounded-lg transition-colors"
          >
            <Bug className="h-4 w-4" />
            <span>Debug</span>
          </button>
          <button
            onClick={() => setShowFundingModal(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-3 rounded-lg transition-all duration-200 font-medium"
          >
            <Plus className="h-5 w-5" />
            <span>Fund Wallet</span>
          </button>
        </div>
      </div>

      {/* Debug Section */}
      {showDebug && (
        <GlassCard className="p-6 bg-yellow-500/10 border border-yellow-500/20">
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">Debug Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p><strong>Payment System Available:</strong> {isFlutterwaveAvailable() ? '✅ YES' : '❌ NO'}</p>
              <p><strong>Window Object:</strong> {typeof window !== 'undefined' ? '✅ Available' : '❌ Not Available'}</p>
              <p><strong>Payment Modal:</strong> ✅ Available</p>
            </div>
            <div>
              <p><strong>Payment Methods:</strong> {PAYMENT_CONFIG.supportedMethods.join(', ')}</p>
              <p><strong>Currency:</strong> {PAYMENT_CONFIG.currency}</p>
              <div className="flex space-x-2 mt-2">
                <button
                  onClick={testFlutterwave}
                  className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded text-xs"
                >
                  Test Flutterwave
                </button>
                <button
                  onClick={testScriptLoading}
                  className="px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded text-xs"
                >
                  Test Script
                </button>
                <button
                  onClick={async () => {
                    const result = await testPaymentIntegration();
                    alert(`Integration test result: ${result ? 'SUCCESS' : 'FAILED'}`);
                  }}
                  className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded text-xs"
                >
                  Test Integration
                </button>
                <button
                  onClick={testFlutterwaveConfigurations}
                  className="px-3 py-1 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded text-xs"
                >
                  Test Configs
                </button>
                <button
                  onClick={testFlutterwaveModal}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded text-xs"
                >
                  Test Modal
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-700/30 p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Overview', icon: Eye },
          { id: 'transactions', label: 'Transactions', icon: RefreshCw },
          { id: 'funding', label: 'Funding', icon: Plus }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-emerald-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Balance Card */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <WalletIcon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm">Current Balance</p>
                <p className="text-2xl font-bold text-white">{formatAmount(balance)}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Total Credits</span>
                <span className="text-emerald-400 font-medium">
                  {formatAmount(transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0))}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Total Debits</span>
                <span className="text-red-400 font-medium">
                  {formatAmount(transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0))}
                </span>
              </div>
            </div>
          </GlassCard>

          {/* Recent Activity */}
          <GlassCard className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {transactions.slice(0, 3).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${getTypeColor(transaction.type)}`}>
                      {getTypeIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{transaction.description}</p>
                      <p className="text-slate-400 text-xs">{new Date(transaction.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${transaction.type === 'credit' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {transaction.type === 'credit' ? '+' : '-'}{formatAmount(transaction.amount)}
                    </p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Transaction History</h3>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-slate-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
                >
                  <option value="all">All Status</option>
                  <option value="successful">Successful</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              
              <button
                onClick={exportTransactions}
                className="flex items-center space-x-2 px-4 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(transaction.type)}`}>
                      {getTypeIcon(transaction.type)}
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{transaction.description}</h4>
                      <p className="text-slate-400 text-sm">Ref: {transaction.reference}</p>
                      <p className="text-slate-400 text-xs">{new Date(transaction.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`text-lg font-semibold ${transaction.type === 'credit' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {transaction.type === 'credit' ? '+' : '-'}{formatAmount(transaction.amount)}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(transaction.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {activeTab === 'funding' && (
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Funding Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-700/30 rounded-lg">
              <h4 className="text-lg font-medium text-white mb-2">Flutterwave Payment</h4>
              <p className="text-slate-400 text-sm mb-4">
                Fund your wallet using Flutterwave payment gateway. Supports cards, bank transfers, and USSD.
              </p>
              <button
                onClick={() => setShowFundingModal(true)}
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
              >
                Fund with Flutterwave
              </button>
            </div>
            
            <div className="p-6 bg-slate-700/30 rounded-lg">
              <h4 className="text-lg font-medium text-white mb-2">Bank Transfer</h4>
              <p className="text-slate-400 text-sm mb-4">
                Transfer funds directly to our bank account and provide proof of payment.
              </p>
              <button className="w-full bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors">
                Get Bank Details
              </button>
            </div>
          </div>

          {/* Available Payment Methods */}
          <div className="mt-6">
            <h4 className="text-lg font-medium text-white mb-4">Available Payment Methods</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="p-4 bg-slate-700/30 rounded-lg text-center">
                  <div className="text-2xl mb-2">{method.icon}</div>
                  <h5 className="text-white font-medium text-sm">{method.name}</h5>
                  <p className="text-slate-400 text-xs">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      )}

      {/* Funding Modal */}
      {showFundingModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <GlassCard className="p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Fund Wallet</h3>
              <button
                onClick={() => setShowFundingModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Amount (₦)
                </label>
                <input
                  type="number"
                  value={fundingAmount}
                  onChange={(e) => setFundingAmount(e.target.value)}
                  placeholder="Enter amount"
                  min="100"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                />
                <p className="text-xs text-slate-500 mt-1">Minimum amount: ₦100</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
                >
                  <option value="flutterwave">Flutterwave (Recommended)</option>
                  <option value="mock">Test Mode</option>
                </select>
              </div>
              
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-blue-400 text-sm">
                  <strong>Note:</strong> This will redirect you to Flutterwave's secure payment page. 
                  You can pay using cards, bank transfers, or USSD.
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={initiatePayment}
                  disabled={isProcessing || !fundingAmount || parseFloat(fundingAmount) < 100}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <div className="flex items-center space-x-2">
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    'Proceed to Payment'
                  )}
                </button>
                <button
                  onClick={() => setShowFundingModal(false)}
                  className="px-4 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default Wallet;