const express = require('express');
const multer = require('multer');
const Jimp = require('jimp');
const path = require('path');

const app = express();
const PORT = 3005;

app.use(express.static('.'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error. Please try again.'
    });
});

const upload = multer({ dest: 'uploads/' });

app.post('/api/transform', upload.single('image'), async (req, res) => {
    try {
        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({ 
                success: false, 
                error: 'No image file uploaded' 
            });
        }

        const spaceType = req.body.spaceType || 'living-room';
        const image = await Jimp.read(req.file.path);
        
        // Get image dimensions and basic analysis
        const width = image.bitmap.width;
        const height = image.bitmap.height;
        const aspectRatio = width / height;
        
        // Analyze image brightness to determine lighting conditions
        let totalBrightness = 0;
        let pixelCount = 0;
        
        image.scan(0, 0, width, height, function (x, y, idx) {
            const red = this.bitmap.data[idx + 0];
            const green = this.bitmap.data[idx + 1];
            const blue = this.bitmap.data[idx + 2];
            const brightness = (red + green + blue) / 3;
            totalBrightness += brightness;
            pixelCount++;
        });
        
        const avgBrightness = totalBrightness / pixelCount;
        const isDark = avgBrightness < 120;
        const isBright = avgBrightness > 180;
        
        // Create enhanced version
        let enhancedImage = image.clone();
        
        if (isDark) {
            enhancedImage.brightness(0.3).contrast(0.4);
        } else if (isBright) {
            enhancedImage.brightness(-0.1).contrast(0.2);
        } else {
            enhancedImage.brightness(0.1).contrast(0.3);
        }
        
        // Apply space-specific enhancements
        switch(spaceType) {
            case 'kitchen':
                enhancedImage.saturate(0.2);
                break;
            case 'bedroom':
                enhancedImage.saturate(-0.1);
                break;
            case 'bathroom':
                enhancedImage.saturate(-0.2).brightness(0.2);
                break;
            case 'terrace':
            case 'balcony':
                enhancedImage.saturate(0.3);
                break;
        }
        
        const outputPath = `uploads/enhanced-${Date.now()}.jpg`;
        await enhancedImage.writeAsync(outputPath);
        
        // Generate intelligent recommendations based on image analysis
        const recommendations = generateSmartRecommendations(spaceType, {
            isDark,
            isBright,
            aspectRatio,
            width,
            height
        });
        
        res.json({ 
            success: true, 
            originalImage: req.file.path,
            enhancedImage: outputPath,
            spaceType: spaceType,
            analysis: {
                brightness: isDark ? 'dark' : isBright ? 'bright' : 'moderate',
                aspectRatio: aspectRatio > 1.5 ? 'wide' : aspectRatio < 0.8 ? 'tall' : 'square',
                resolution: `${width}x${height}`
            },
            recommendations: recommendations
        });
    } catch (error) {
        console.error('Error processing image:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Unable to process image. Please try again.' 
        });
    }
});

function generateSmartRecommendations(spaceType, analysis) {
    const baseRecommendations = {
        'kitchen': [
            'Add under-cabinet LED lighting for task illumination',
            'Consider a kitchen island for extra prep space',
            'Install a tile backsplash for easy cleanup',
            'Add pendant lights over the counter area'
        ],
        'living-room': [
            'Add floor lamps in corners for ambient lighting',
            'Consider a statement wall with accent color',
            'Add throw pillows and blankets for comfort',
            'Install floating shelves for display and storage'
        ],
        'bedroom': [
            'Add blackout curtains for better sleep quality',
            'Install bedside table lamps for reading',
            'Consider a soft area rug for warmth',
            'Add wall-mounted reading lights'
        ],
        'bathroom': [
            'Install LED mirror lighting for better visibility',
            'Add a rainfall showerhead for luxury feel',
            'Consider heated flooring for comfort',
            'Add storage solutions like floating shelves'
        ],
        'terrace': [
            'Add string lights for evening ambiance',
            'Install weather-resistant outdoor furniture',
            'Create plant zones with different heights',
            'Add outdoor cushions and throws'
        ],
        'balcony': [
            'Use vertical planters to maximize space',
            'Add folding furniture for flexibility',
            'Install privacy screens or curtains',
            'Consider a small outdoor rug'
        ]
    };
    
    let recommendations = [...baseRecommendations[spaceType]];
    
    // Add specific recommendations based on image analysis
    if (analysis.isDark) {
        recommendations.unshift('🔆 Your room appears dark - add more lighting sources');
        recommendations.push('Consider light-colored paint to reflect more light');
    }
    
    if (analysis.isBright) {
        recommendations.push('🪟 Great natural light! Add plants to take advantage');
        recommendations.push('Consider sheer curtains to soften bright light');
    }
    
    if (analysis.aspectRatio > 1.5) {
        recommendations.push('📐 Wide space detected - consider creating zones');
    }
    
    if (analysis.aspectRatio < 0.8) {
        recommendations.push('📐 Tall space detected - use vertical wall space');
    }
    
    return recommendations.slice(0, 6); // Limit to 6 recommendations
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});