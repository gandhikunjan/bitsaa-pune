import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  User, 
  Phone, 
  Hash, 
  CheckCircle, 
  Download, 
  ShieldCheck, 
  LogOut,
  QrCode,
  Send,
  ArrowRight,
  ArrowLeft,
  Users,
  Baby
} from 'lucide-react';

// --- Components ---

// Simple Card Component
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 ${className}`}>
    {children}
  </div>
);

// --- Main Application ---

export default function App() {
  // State
  const [step, setStep] = useState(1);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    bitsId: '',
    adults: 1,
    kids: 0,
    totalAmount: 1000,
    paymentMode: 'UPI',
    utrNumber: '', // Transaction ID
    timestamp: ''
  });

  // Mock Data (simulating a database)
  const [registrations, setRegistrations] = useState([
    { name: "Aditya Roy", mobile: "9876543210", bitsId: "2010A7PS001G", adults: 2, kids: 0, totalAmount: 2000, paymentMode: "UPI", utrNumber: "UPI123456789", timestamp: "2023-10-25 10:30" },
    { name: "Sneha Gupta", mobile: "9123456789", bitsId: "2015B3A7045P", adults: 1, kids: 1, totalAmount: 1800, paymentMode: "Bank Transfer", utrNumber: "IMPS98765432", timestamp: "2023-10-26 14:15" },
  ]);

  // Constants
  const UPI_ID = "9823162807@timecosmos"; // Replace with actual UPI ID
  const ACCOUNT_DETAILS = {
    name: "THE BITSAA Pune",
    bank: "THE COSMOS CO-OP BANK LTD.",
    ifsc: "COSB0000028",
    accNo: "007204201215401"
  };

  const RATES = {
    adult: 1000,
    kid: 800
  };

  // --- Handlers ---

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Handle number inputs specifically to recalculate total
    if (name === 'adults' || name === 'kids') {
      const val = parseInt(value) || 0;
      // Prevent negative numbers
      if (val < 0) return;

      const newAdults = name === 'adults' ? val : formData.adults;
      const newKids = name === 'kids' ? val : formData.kids;
      
      setFormData({ 
        ...formData, 
        [name]: val,
        totalAmount: (newAdults * RATES.adult) + (newKids * RATES.kid)
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.name || !formData.mobile || !formData.bitsId) {
        alert("Please fill in all details.");
        return;
      }
      if (formData.mobile.length < 10) {
        alert("Please enter a valid mobile number.");
        return;
      }
      if (formData.adults < 1) {
        alert("At least one adult must be registered.");
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    if (!formData.utrNumber) {
      alert("Please enter the Transaction/UTR Reference Number.");
      return;
    }

    const newEntry = {
      ...formData,
      timestamp: new Date().toLocaleString()
    };

    setRegistrations([...registrations, newEntry]);
    setStep(3); // Move to Success Step
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPass === 'bitsaa') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPass('');
    } else {
      alert("Invalid Password. Try 'bitsaa'");
    }
  };

  const downloadCSV = () => {
    const headers = ["Name", "Mobile", "BITS ID", "Adults", "Kids", "Total Amount", "Payment Mode", "UTR/Ref No", "Timestamp"];
    const csvContent = [
      headers.join(","),
      ...registrations.map(row => 
        `${row.name},${row.mobile},${row.bitsId},${row.adults},${row.kids},${row.totalAmount},${row.paymentMode},${row.utrNumber},"${row.timestamp}"`
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `BITSAA_Payments_${new Date().toISOString().slice(0,10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generateWhatsAppLink = () => {
    const text = `Hi, I have registered for the BITSAA Pune event.\nName: ${formData.name}\nPax: ${formData.adults} Adults, ${formData.kids} Kids\nAmount Paid: ₹${formData.totalAmount}\nTxn ID: ${formData.utrNumber}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  // Reset form for next user
  const resetForm = () => {
    setFormData({
      name: '',
      mobile: '',
      bitsId: '',
      adults: 1,
      kids: 0,
      totalAmount: 1000,
      paymentMode: 'UPI',
      utrNumber: '',
      timestamp: ''
    });
    setStep(1);
  };

  // --- Render Steps ---

  // Step 1: Personal Details
  const renderStep1 = () => (
    <div className="space-y-4 animate-fadeIn">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Registration Details</h2>
        <p className="text-sm text-gray-500">Step 1 of 3</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <div className="relative">
          <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Ex: Rahul Dravid"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="9876543210"
              maxLength={10}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">BITS ID</label>
          <div className="relative">
            <Hash className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="bitsId"
              value={formData.bitsId}
              onChange={handleInputChange}
              className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition uppercase"
              placeholder="2018A7PS0123P"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-2">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Guests & Charges</h3>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Adults (₹1000)</label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="number"
                name="adults"
                min="1"
                value={formData.adults}
                onChange={handleInputChange}
                className="pl-9 w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Kids (₹800)</label>
            <div className="relative">
              <Baby className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="number"
                name="kids"
                min="0"
                value={formData.kids}
                onChange={handleInputChange}
                className="pl-9 w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-gray-200">
          <span className="text-sm font-medium text-gray-600">Total Payable:</span>
          <span className="text-xl font-bold text-blue-900">₹{formData.totalAmount}</span>
        </div>
      </div>

      <button
        onClick={handleNext}
        className="w-full mt-6 bg-blue-900 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-blue-800 transition flex items-center justify-center gap-2"
      >
        Next Step <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );

  // Step 2: Payment
  const renderStep2 = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Payment</h2>
        <p className="text-sm text-gray-500">Step 2 of 3</p>
      </div>
      
      <div className="bg-blue-50 text-blue-900 p-3 rounded-lg text-center border border-blue-100">
        <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">Total Amount</span>
        <span className="text-2xl font-bold">₹{formData.totalAmount}</span>
        <div className="text-xs mt-1 opacity-80">({formData.adults} Adults, {formData.kids} Kids)</div>
      </div>

      {/* Payment Tabs */}
      <div className="flex bg-gray-100 p-1 rounded-lg mb-4">
        <button 
          onClick={() => setFormData({...formData, paymentMode: 'UPI'})}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition ${formData.paymentMode === 'UPI' ? 'bg-white shadow text-blue-900' : 'text-gray-500'}`}
        >
          UPI / QR Code
        </button>
        <button 
          onClick={() => setFormData({...formData, paymentMode: 'Bank Transfer'})}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition ${formData.paymentMode === 'Bank Transfer' ? 'bg-white shadow text-blue-900' : 'text-gray-500'}`}
        >
          Bank Transfer
        </button>
      </div>

      {formData.paymentMode === 'UPI' ? (
        <div className="flex flex-col items-center p-4 bg-gray-50 border border-dashed border-gray-300 rounded-xl">
          <p className="text-sm text-gray-600 mb-2">Scan with GPay, PhonePe, Paytm</p>
          {/* Dynamic QR Code Generation using qrserver API */}
          <div className="bg-white p-2 rounded-lg shadow-sm border mb-3">
             <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=${UPI_ID}%26pn=BITSAA%20Pune%26am=${formData.totalAmount}%26cu=INR`} 
              alt="UPI QR Code" 
              className="w-32 h-32 object-contain"
            />
          </div>
          <p className="text-xs text-gray-500 font-mono select-all">UPI ID: {UPI_ID}</p>
        </div>
      ) : (
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-900 space-y-2">
          <p><strong>Bank:</strong> {ACCOUNT_DETAILS.bank}</p>
          <p><strong>Name:</strong> {ACCOUNT_DETAILS.name}</p>
          <p className="font-mono select-all"><strong>A/C No:</strong> {ACCOUNT_DETAILS.accNo}</p>
          <p className="font-mono select-all"><strong>IFSC:</strong> {ACCOUNT_DETAILS.ifsc}</p>
          <p className="pt-2 text-xs text-blue-700">Please transfer exactly <strong>₹{formData.totalAmount}</strong></p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Reference Number (UTR/Txn ID)
          <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="utrNumber"
          value={formData.utrNumber}
          onChange={handleInputChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter 12-digit UTR number"
        />
        <p className="text-xs text-gray-500 mt-1">Found in your payment app's history.</p>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={handleBack}
          className="flex-1 py-3 border border-gray-300 text-gray-600 rounded-lg font-semibold hover:bg-gray-50 transition"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="flex-2 w-full bg-green-600 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-green-700 transition flex items-center justify-center gap-2"
        >
          Confirm Payment <CheckCircle className="h-5 w-5" />
        </button>
      </div>
    </div>
  );

  // Step 3: Success
  const renderStep3 = () => (
    <div className="text-center py-8 animate-fadeIn">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
      <p className="text-gray-600 mb-8">
        Thank you, <span className="font-semibold text-gray-900">{formData.name}</span>.<br/>
        We have received your payment of ₹{formData.totalAmount}.
      </p>

      <div className="space-y-3">
        <a 
          href={generateWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="block w-full bg-green-500 text-white py-3 rounded-lg font-bold shadow hover:bg-green-600 transition flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" /> Send Acknowledgement
        </a>
        
        <button 
          onClick={downloadCSV}
          className="block w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" /> Download Receipt
        </button>
      </div>

      <button onClick={resetForm} className="mt-8 text-blue-600 text-sm hover:underline">
        Register Another Person
      </button>
    </div>
  );

  // --- Admin Panel Render ---
  
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 font-sans">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
              <ShieldCheck className="h-8 w-8" /> Admin Dashboard
            </h1>
            <button 
              onClick={() => setIsAdmin(false)} 
              className="text-gray-600 hover:text-red-600 flex items-center gap-2"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Total Payments: {registrations.length}</h2>
                <p className="text-gray-500 text-sm">Real-time overview of collections</p>
              </div>
              <button 
                onClick={downloadCSV}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Export Excel
              </button>
            </div>

            <div className="overflow-x-auto border rounded-lg">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-100 text-gray-700 uppercase font-semibold">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Bits ID</th>
                    <th className="p-4">Pax</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Ref No</th>
                    <th className="p-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {registrations.map((reg, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition">
                      <td className="p-4 font-medium text-gray-900">
                        {reg.name}
                        <div className="text-xs text-gray-400 font-normal">{reg.mobile}</div>
                      </td>
                      <td className="p-4">{reg.bitsId}</td>
                      <td className="p-4">
                        {reg.adults}A, {reg.kids}K
                      </td>
                       <td className="p-4 font-bold text-blue-700">
                        ₹{reg.totalAmount}
                      </td>
                      <td className="p-4 font-mono text-xs">
                        {reg.utrNumber}
                        <div className="text-xs text-gray-400 font-sans mt-1 bg-gray-100 inline-block px-1 rounded">{reg.paymentMode}</div>
                      </td>
                      <td className="p-4 text-xs text-gray-500">{reg.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {registrations.length === 0 && (
              <div className="text-center py-10 text-gray-400">No records found.</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4 font-sans text-gray-800">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-3 bg-blue-900 rounded-lg shadow-lg mb-3">
          <QrCode className="h-8 w-8 text-yellow-400" />
        </div>
        <h1 className="text-3xl font-bold text-blue-900 tracking-tight">BITSAA Pune</h1>
        <p className="text-blue-700 opacity-80 font-medium">Event Registration & Payment</p>
      </div>

      {/* Main Card */}
      <Card className="w-full max-w-md">
        {/* Progress Bar */}
        <div className="flex h-1.5 w-full bg-gray-100">
          <div className={`h-full bg-blue-600 transition-all duration-300 ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`}></div>
        </div>

        <div className="p-6 md:p-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </div>
      </Card>

      {/* Footer / Admin Link */}
      <div className="mt-8 text-center text-sm">
        <button 
          onClick={() => setShowAdminLogin(true)}
          className="text-gray-400 hover:text-blue-600 transition flex items-center justify-center gap-1 mx-auto"
        >
          <ShieldCheck className="w-4 h-4" /> Admin Login
        </button>
      </div>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl transform transition-all scale-100">
            <h3 className="text-lg font-bold mb-4 text-gray-800">Admin Verification</h3>
            <input 
              type="password"
              placeholder="Enter password"
              className="w-full p-3 border rounded-lg mb-4"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setShowAdminLogin(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button 
                onClick={handleAdminLogin}
                className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
              >
                Login
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">Hint: The password is 'bitsaa'</p>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
