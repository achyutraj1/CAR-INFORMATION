import React from 'react';

interface SearchFormProps {
  year: string;
  setYear: (value: string) => void;
  make: string;
  setMake: (value: string) => void;
  model: string;
  setModel: (value: string) => void;
  variant: string;
  setVariant: (value: string) => void;
  variants: string[];
  isFetchingVariants: boolean;
  onCarDetailsSearch: () => void;
  onFeatureDetailsSearch: () => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ 
  year, setYear, make, setMake, model, setModel, 
  variant, setVariant, variants, isFetchingVariants,
  onCarDetailsSearch, onFeatureDetailsSearch, isLoading 
}) => {
  const showVariantDropdown = variants.length > 0 || isFetchingVariants;
  const showActionButtons = showVariantDropdown && variants.length > 0 && !isFetchingVariants;

  return (
    <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <input
          type="number"
          placeholder="Year (e.g., 2023)"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
          required
        />
        <input
          type="text"
          placeholder="Make (e.g., BMW)"
          value={make}
          onChange={(e) => setMake(e.target.value)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
          required
        />
        <input
          type="text"
          placeholder="Model (e.g., M3)"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
          required
        />
      </div>

      {showVariantDropdown && (
        <div className="mb-4 animate-fade-in">
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            disabled={isFetchingVariants || variants.length === 0}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow appearance-none"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
            }}
          >
            {isFetchingVariants ? (
              <option>Fetching variants...</option>
            ) : (
              variants.map((v) => <option key={v} value={v}>{v}</option>)
            )}
          </select>
        </div>
      )}

      {showActionButtons && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-fade-in">
            <button
                type="button"
                onClick={onCarDetailsSearch}
                disabled={isLoading}
                className="w-full px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            >
                {isLoading ? 'Inspecting...' : 'Car Details'}
            </button>
            <button
                type="button"
                onClick={onFeatureDetailsSearch}
                disabled={isLoading}
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            >
                {isLoading ? 'Inspecting...' : 'Feature Details'}
            </button>
        </div>
      )}
    </form>
  );
};

export default SearchForm;
