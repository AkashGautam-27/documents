import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import authService from '../services/authService';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const VerifyOTP = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  useEffect(() => {
    // If no email is in state (user navigated here directly), kick them back to forgot-password
    if (!email) {
      toast.error('Please request an OTP first');
      navigate('/forgot-password', { replace: true });
    }
  }, [email, navigate]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await authService.verifyOtp({ email, otp: data.otp });
      toast.success('OTP Verified successfully!');
      // Navigate to reset password, passing the email forward
      navigate('/reset-password', { state: { email }, replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid or expired OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Verify OTP</h2>
          <p className="mt-2 text-sm text-gray-500">
            Enter the 6-digit code sent to <span className="font-semibold">{email}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">One-Time Password</label>
            <input
              type="text"
              {...register('otp', { 
                required: 'OTP is required',
                minLength: { value: 6, message: 'OTP must be exactly 6 digits' },
                maxLength: { value: 6, message: 'OTP must be exactly 6 digits' }
              })}
              className={`appearance-none block w-full px-4 py-3 rounded-xl border ${errors.otp ? 'border-red-500 ring-red-500' : 'border-gray-300'} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center tracking-widest text-xl focus:border-transparent transition duration-200`}
              placeholder="123456"
            />
            {errors.otp && <p className="mt-1 text-sm text-red-500 text-center">{errors.otp.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/forgot-password" className="text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
            Resend Code
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
