import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload';

const Profile = () => {
  const { updateUserData } = useAuth();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm();
  const watchedImage = watch('profileImage');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getCurrentUser();
        // Load the form with the fetched data
        reset({
          fullName: data.fullName,
          username: data.username,
          email: data.email,
          profileImage: data.profileImage || '',
        });
      } catch (error) {
        toast.error('Failed to load profile data');
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, [reset]);

  const onSubmit = async (data) => {
    try {
      setUpdating(true);
      await updateUserData(data);
    } catch (error) {
      // Errors handled by AuthContext toasts
    } finally {
      setUpdating(false);
    }
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Profile Settings</h2>
          <Link to="/home" className="text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
            &larr; Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Interactive Avatar Upload Component */}
            <div className="mb-6">
              <ImageUpload 
                currentImage={watchedImage} 
                onUploadSuccess={(url) => setValue('profileImage', url, { shouldDirty: true })} 
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  {...register('fullName', { required: 'Full name is required' })}
                  className={`appearance-none block w-full px-4 py-3 rounded-xl border ${errors.fullName ? 'border-red-500 ring-red-500' : 'border-gray-300'} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200`}
                />
                {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input
                  type="text"
                  {...register('username', { required: 'Username is required' })}
                  className={`appearance-none block w-full px-4 py-3 rounded-xl border ${errors.username ? 'border-red-500 ring-red-500' : 'border-gray-300'} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200`}
                />
                {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                  })}
                  className={`appearance-none block w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 ring-red-500' : 'border-gray-300'} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200`}
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>

              {/* Hidden field for Profile Image URL, managed by ImageUpload component */}
              <input type="hidden" {...register('profileImage')} />
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                disabled={updating}
                className="w-full sm:w-auto flex justify-center py-3 px-8 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {updating ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
