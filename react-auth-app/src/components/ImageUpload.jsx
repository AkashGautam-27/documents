import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import uploadService from '../services/uploadService';

const ImageUpload = ({ currentImage, onUploadSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage);
  const fileInputRef = useRef(null);

  // Sync preview with external state changes (like initial load)
  useEffect(() => {
    setPreview(currentImage);
  }, [currentImage]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Client-side validation
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast.error('Invalid file type. Only JPG, PNG, and WebP are allowed.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size exceeds 5MB limit.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // Set local preview instantly
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // Upload to server
    try {
      setUploading(true);
      const imageUrl = await uploadService.uploadImage(file);
      onUploadSuccess(imageUrl);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload image. Please try again.');
      setPreview(currentImage); // revert on failure
    } finally {
      setUploading(false);
      // clear input
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative group rounded-full">
        <img
          src={preview || 'https://via.placeholder.com/150?text=Upload+Avatar'}
          alt="Profile Preview"
          className={`h-32 w-32 rounded-full object-cover border-4 border-gray-100 shadow-sm transition-opacity duration-200 ${uploading ? 'opacity-50' : 'opacity-100'}`}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Invalid+URL'; }}
        />
        
        {/* Hover overlay to change image */}
        <div 
          onClick={() => !uploading && fileInputRef.current.click()}
          className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity duration-200"
        >
          <span className="text-white text-sm font-semibold">
            {uploading ? 'Uploading...' : 'Change'}
          </span>
        </div>
        
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white shadow"></div>
          </div>
        )}
      </div>
      
      <p className="mt-4 text-xs font-medium text-gray-500">JPG, PNG or WebP. Max 5MB.</p>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/jpeg, image/png, image/webp"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageUpload;
