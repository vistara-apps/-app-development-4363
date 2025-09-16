import React, { useState } from 'react'
import { Camera, Scan, Upload, ArrowLeft } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Modal from './Modal'
import NutritionAnalysis from './NutritionAnalysis'
import { analyzeSnack } from '../services/aiService'
import { searchProduct } from '../services/productService'

const Scanner = ({ onNavigate }) => {
  const { addToScanHistory, addRecommendation } = useUser()
  const [scanMode, setScanMode] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scannedSnack, setScannedSnack] = useState(null)
  const [showResults, setShowResults] = useState(false)

  const handleBarcodeInput = async (barcode) => {
    if (!barcode.trim()) return
    
    setIsScanning(true)
    try {
      const productData = await searchProduct(barcode)
      if (productData) {
        const analysisResult = await analyzeSnack(productData)
        const snack = {
          upc: barcode,
          name: productData.product_name || 'Unknown Product',
          brand: productData.brands || 'Unknown Brand',
          imageUrl: productData.image_url || null,
          nutritionalInfo: productData.nutriments || {},
          ingredientList: productData.ingredients_text || '',
          aiScore: analysisResult.score,
          aiExplanation: analysisResult.explanation,
        }
        
        setScannedSnack(snack)
        addToScanHistory(snack)
        setShowResults(true)
      }
    } catch (error) {
      console.error('Scanning error:', error)
      // For demo purposes, create a mock snack
      const mockSnack = {
        upc: barcode,
        name: 'Granola Bar (Demo)',
        brand: 'Demo Brand',
        imageUrl: null,
        nutritionalInfo: {
          'energy-kcal_100g': 450,
          'sugars_100g': 15,
          'fiber_100g': 4,
          'proteins_100g': 8,
        },
        ingredientList: 'Oats, honey, almonds, dried cranberries',
        aiScore: 7.2,
        aiExplanation: 'This granola bar has moderate nutrition with good fiber content but relatively high sugar.',
      }
      setScannedSnack(mockSnack)
      addToScanHistory(mockSnack)
      setShowResults(true)
    } finally {
      setIsScanning(false)
    }
  }

  const handlePhotoScan = async () => {
    setIsScanning(true)
    // Simulate photo processing
    setTimeout(() => {
      const mockSnack = {
        upc: `photo-${Date.now()}`,
        name: 'Trail Mix (Photo Scan)',
        brand: 'Nature Valley',
        imageUrl: null,
        nutritionalInfo: {
          'energy-kcal_100g': 520,
          'sugars_100g': 12,
          'fiber_100g': 6,
          'proteins_100g': 12,
        },
        ingredientList: 'Almonds, peanuts, raisins, dark chocolate chips',
        aiScore: 8.1,
        aiExplanation: 'Excellent balance of protein, healthy fats, and moderate sugar from natural sources.',
      }
      setScannedSnack(mockSnack)
      addToScanHistory(mockSnack)
      setShowResults(true)
      setIsScanning(false)
    }, 2000)
  }

  const ScanModeSelector = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Scan Your Snack</h2>
        <p className="text-text-secondary">Choose how you'd like to scan your snack</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card 
          onClick={() => setScanMode('barcode')}
          className="cursor-pointer hover:shadow-lg transition-shadow text-center"
        >
          <Scan size={48} className="mx-auto mb-4 text-primary" />
          <h3 className="font-semibold text-text-primary mb-2">Scan Barcode</h3>
          <p className="text-sm text-text-secondary">Point camera at barcode for instant results</p>
        </Card>

        <Card 
          onClick={() => setScanMode('photo')}
          className="cursor-pointer hover:shadow-lg transition-shadow text-center"
        >
          <Camera size={48} className="mx-auto mb-4 text-accent" />
          <h3 className="font-semibold text-text-primary mb-2">Take Photo</h3>
          <p className="text-sm text-text-secondary">Snap a picture to identify your snack</p>
        </Card>
      </div>
    </div>
  )

  const BarcodeScanner = () => {
    const [barcodeInput, setBarcodeInput] = useState('')

    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <button 
            onClick={() => setScanMode(null)}
            className="p-2 rounded-lg bg-bg hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-bold text-text-primary">Barcode Scanner</h2>
        </div>

        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 text-white min-h-64 flex items-center justify-center">
          <div className="text-center">
            <Scan size={64} className="mx-auto mb-4 opacity-70" />
            <p className="mb-4">Position barcode in the camera view</p>
            <div className="w-48 h-2 bg-white/20 rounded-full mx-auto">
              <div className="w-32 h-2 bg-primary rounded-full animate-pulse"></div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Or enter barcode manually:
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="Enter UPC/EAN barcode"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button
                onClick={() => handleBarcodeInput(barcodeInput)}
                disabled={isScanning || !barcodeInput.trim()}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isScanning ? 'Scanning...' : 'Scan'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const PhotoScanner = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-6">
        <button 
          onClick={() => setScanMode(null)}
          className="p-2 rounded-lg bg-bg hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-text-primary">Photo Scanner</h2>
      </div>

      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-64 flex items-center justify-center">
        <div className="text-center">
          <Camera size={64} className="mx-auto mb-4 text-accent" />
          <p className="text-text-primary mb-4">Take a clear photo of your snack</p>
          <button
            onClick={handlePhotoScan}
            disabled={isScanning}
            className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 flex items-center space-x-2 mx-auto"
          >
            <Upload size={20} />
            <span>{isScanning ? 'Processing...' : 'Choose Photo'}</span>
          </button>
        </div>
      </Card>

      <div className="text-center">
        <p className="text-sm text-text-secondary">
          For best results, ensure the product name and ingredients are clearly visible
        </p>
      </div>
    </div>
  )

  if (showResults && scannedSnack) {
    return (
      <Modal 
        isOpen={showResults} 
        onClose={() => {
          setShowResults(false)
          setScannedSnack(null)
          setScanMode(null)
        }}
      >
        <NutritionAnalysis 
          snack={scannedSnack} 
          onClose={() => {
            setShowResults(false)
            setScannedSnack(null)
            setScanMode(null)
          }}
          onNavigate={onNavigate}
        />
      </Modal>
    )
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {!scanMode && <ScanModeSelector />}
      {scanMode === 'barcode' && <BarcodeScanner />}
      {scanMode === 'photo' && <PhotoScanner />}
    </div>
  )
}

export default Scanner