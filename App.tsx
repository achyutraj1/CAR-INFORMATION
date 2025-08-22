import React, { useState, useCallback, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import CarDetailsCard from './components/CarDetailsCard';
import FeatureDetailsCard from './components/FeatureDetailsCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { fetchCarDetails, fetchCarVariants, fetchFeatureDetails } from './services/geminiService';
import type { CarDetails, FeatureDetails } from './types';

const App: React.FC = () => {
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [variant, setVariant] = useState('');
  const [variants, setVariants] = useState<string[]>([]);

  const [carDetails, setCarDetails] = useState<CarDetails | null>(null);
  const [featureDetails, setFeatureDetails] = useState<FeatureDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingVariants, setIsFetchingVariants] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getVariants = useCallback(async () => {
      setIsFetchingVariants(true);
      setError(null);
      setVariants([]);
      setVariant('');
      setCarDetails(null); // Clear previous results
      setFeatureDetails(null); // Clear previous results
      try {
          const fetchedVariants = await fetchCarVariants(year, make, model);
          setVariants(fetchedVariants);
          if (fetchedVariants.length > 0) {
              setVariant(fetchedVariants[0]);
          } else {
            setError("No variants found for this model. Please check the details.");
          }
      } catch (err) {
          setError("Could not fetch variants. The model may not exist for the specified year.");
      } finally {
          setIsFetchingVariants(false);
      }
  }, [year, make, model]);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      if (year.length === 4 && make.length > 1 && model.length > 0) {
        getVariants();
      } else {
        setVariants([]);
        setVariant('');
      }
    }, 500); // 500ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [year, make, model, getVariants]);


  const handleCarDetailsSearch = useCallback(async () => {
    if (!year || !make || !model || !variant) {
      setError('Please fill in all fields and select a variant.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setCarDetails(null);
    setFeatureDetails(null);

    try {
      const details = await fetchCarDetails(year, make, model, variant);
      setCarDetails(details);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [year, make, model, variant]);

  const handleFeatureDetailsSearch = useCallback(async () => {
    if (!year || !make || !model || !variant) {
      setError('Please fill in all fields and select a variant.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setCarDetails(null);
    setFeatureDetails(null);

    try {
      const details = await fetchFeatureDetails(year, make, model, variant);
      setFeatureDetails(details);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [year, make, model, variant]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 md:p-8">
      <style>{`
        .animate-fade-in { 
          animation: fadeIn 0.5s ease-in-out; 
        }
        @keyframes fadeIn { 
          from { opacity: 0; transform: translateY(-10px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
      `}</style>
      <div className="container mx-auto max-w-4xl">
        <header className="text-center my-8 md:my-12">
            <h1 className="text-5xl font-extrabold text-white tracking-tight">
                <span className="text-cyan-400">Car</span> Information
            </h1>
            <p className="mt-4 text-lg text-gray-400">Get detailed specs for any vehicle.</p>
        </header>

        <main>
          <SearchForm 
            year={year} setYear={setYear}
            make={make} setMake={setMake}
            model={model} setModel={setModel}
            variant={variant} setVariant={setVariant}
            variants={variants}
            isFetchingVariants={isFetchingVariants}
            onCarDetailsSearch={handleCarDetailsSearch}
            onFeatureDetailsSearch={handleFeatureDetailsSearch}
            isLoading={isLoading}
          />
          
          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          
          {carDetails && !isLoading && <CarDetailsCard data={carDetails} />}
          {featureDetails && !isLoading && <FeatureDetailsCard data={featureDetails} />}
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Powered by Gemini AI. Information may not be 100% accurate.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
