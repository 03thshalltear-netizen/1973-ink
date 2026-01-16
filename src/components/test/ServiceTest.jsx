import React from 'react';
import { useGallery, useArtists } from '../../hooks/useApi';
import { isMockMode } from '../../services';
import useAppStore from '../../stores/useAppStore';

const ServiceTest = () => {
  // Test với hooks
  const { data: galleryData, loading: galleryLoading } = useGallery();
  const { data: artistsData } = useArtists();
  
  // Test với store
  const { gallery, artists, fetchGallery, fetchArtists } = useAppStore();
  
  React.useEffect(() => {
    fetchGallery();
    fetchArtists();
  }, [fetchGallery, fetchArtists]);
  
  return (
    <div className="p-6 bg-gray-50 rounded-lg">
      <div className="mb-4">
        <h2 className="text-xl font-bold">Service Layer Test</h2>
        <p className="text-sm text-gray-600">
          Mode: <span className={isMockMode() ? 'text-yellow-600' : 'text-green-600'}>
            {isMockMode() ? 'MOCK' : 'REAL'}
          </span>
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Test với useApi hook */}
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold mb-2">useApi Hook Test</h3>
          {galleryLoading ? (
            <p>Loading gallery...</p>
          ) : (
            <div>
              <p>Gallery items: {galleryData?.items?.length || 0}</p>
              <p>Artists: {artistsData?.length || 0}</p>
            </div>
          )}
        </div>
        
        {/* Test với Zustand store */}
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold mb-2">Zustand Store Test</h3>
          <p>Gallery in store: {gallery.length} items</p>
          <p>Artists in store: {artists.length} artists</p>
        </div>
      </div>
      
      {/* Test buttons */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => fetchGallery()}
          className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
        >
          Refresh Gallery
        </button>
        
        <button
          onClick={() => fetchArtists()}
          className="px-3 py-1 bg-green-500 text-white rounded text-sm"
        >
          Refresh Artists
        </button>
      </div>
    </div>
  );
};

export default ServiceTest;