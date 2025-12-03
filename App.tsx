import React, { useEffect, useState, useMemo, useRef } from 'react';
import { Search, Loader2, Sparkles, Package, Upload, FileDown } from 'lucide-react';
import { RAW_CSV_DATA } from './constants';
import { parseCSV } from './utils/csvParser';
import { generateContent } from './services/geminiService';
import { Product, SocialContent } from './types';
import { ProductCard } from './components/ProductCard';
import { SocialOutput } from './components/SocialOutput';

const STORAGE_KEY = 'baawa_products_v1';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [generatedContent, setGeneratedContent] = useState<SocialContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Initial Load: Check Local Storage first, else use default RAW_CSV_DATA
  useEffect(() => {
    const storedProducts = localStorage.getItem(STORAGE_KEY);
    if (storedProducts) {
      try {
        const parsed = JSON.parse(storedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        } else {
          setProducts(parseCSV(RAW_CSV_DATA));
        }
      } catch (e) {
        console.error("Failed to parse local storage", e);
        setProducts(parseCSV(RAW_CSV_DATA));
      }
    } else {
      setProducts(parseCSV(RAW_CSV_DATA));
    }
  }, []);

  // Filtering logic
  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    const lowerQuery = searchQuery.toLowerCase();
    return products.filter(p => 
      p.sku.toLowerCase().includes(lowerQuery) || 
      p.name.toLowerCase().includes(lowerQuery)
    );
  }, [products, searchQuery]);

  // Handle CSV Upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) {
        try {
          const parsedProducts = parseCSV(text);
          if (parsedProducts.length === 0) {
            setError("No valid products found in CSV. Please check the format.");
          } else {
            setProducts(parsedProducts);
            // Save to Local Storage
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedProducts));
            
            // Reset state
            setSelectedProduct(null);
            setGeneratedContent(null);
            setSearchQuery('');
            setError(null);
          }
        } catch (err) {
          setError("Failed to parse CSV file.");
        }
      }
    };
    reader.readAsText(file);
    // Reset input so same file can be selected again if needed
    event.target.value = '';
  };

  // Download Template
  const downloadTemplate = () => {
    const headers = "ID,SKU,Name,product link,Short description,Description,Sale price,Regular price,Categories,Images,Product Brands\n";
    const example = `101,EXAMPLE-SKU-01,Luxury Gold Watch,https://baawa.ng/example-product,"A short catchy description","<p>Full HTML description here</p>",50000,60000,"Watches > Luxury",https://baawa.ng/image.jpg,BrandName`;
    const csvContent = headers + example;
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'baawa_import_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle Generation
  const handleGenerate = async () => {
    if (!selectedProduct) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const content = await generateContent(selectedProduct);
      setGeneratedContent(content);
      
      // Auto-scroll to results on mobile after generation
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError("Failed to generate content. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">Baawa Social Gen</h1>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4">
             <button 
                onClick={downloadTemplate}
                className="text-xs sm:text-sm font-medium text-slate-500 hover:text-slate-700 flex items-center gap-2 transition-colors px-2 py-1.5 rounded-lg hover:bg-slate-100"
                title="Download CSV Template"
              >
                <FileDown size={16} />
                <span className="hidden sm:inline">Template</span>
             </button>

             <label className="cursor-pointer text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-2 transition-colors bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
                <Upload size={16} />
                Import CSV
                <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
             </label>
             
             <div className="hidden sm:block w-px h-6 bg-slate-200"></div>
             <div className="text-xs sm:text-sm text-slate-500 font-medium">
                {products.length} Items
              </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Panel: Product Search & List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search SKU / Name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              />
            </div>

            <div className="flex-grow overflow-y-auto pr-1 space-y-3 h-[40vh] lg:h-auto lg:max-h-[calc(100vh-200px)] border border-slate-100 rounded-xl bg-white/50 p-2">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Package className="mx-auto w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm">No products found.</p>
                </div>
              ) : (
                filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    isSelected={selectedProduct?.id === product.id}
                    onSelect={(p) => {
                      setSelectedProduct(p);
                      setGeneratedContent(null);
                      setError(null);
                    }} 
                  />
                ))
              )}
            </div>
          </div>

          {/* Right Panel: Action & Result */}
          <div className="lg:col-span-7 flex flex-col gap-6" ref={resultRef}>
            
            {/* Selection Status */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
              {!selectedProduct ? (
                <div className="text-center py-8">
                  <div className="bg-indigo-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Package className="text-indigo-400 w-6 h-6" />
                  </div>
                  <h3 className="text-slate-900 font-medium">Select a Product</h3>
                  <p className="text-slate-500 text-sm mt-1">Select from the list or upload a CSV to start.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <img 
                      src={selectedProduct.images[0]} 
                      className="w-20 h-20 object-cover rounded-lg bg-gray-100 border border-slate-100 shrink-0"
                      alt="Selected"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded mb-1">
                        {selectedProduct.sku}
                      </span>
                      <h2 className="text-base font-bold text-slate-900 leading-tight mb-1 truncate">{selectedProduct.name}</h2>
                      <p className="text-xs text-slate-500 line-clamp-1">{selectedProduct.brand}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold rounded-xl shadow-md shadow-indigo-100 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating Magic...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Content
                      </>
                    )}
                  </button>
                  
                  {error && (
                    <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                      {error}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Generated Content Display */}
            {generatedContent && selectedProduct && (
              <SocialOutput content={generatedContent} />
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;